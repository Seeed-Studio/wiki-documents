'use strict';

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const {signVisitorToken, verifyVisitorToken, VISITOR_ID} = require('./visitorToken.cjs');

const TURN_LIMIT = 5;
const STATE_VERSION = 1;
const MAX_BUCKETS = 5000;
const MAX_REMEMBERED_SECRETS = 500;
const DAY_MS = 24 * 60 * 60 * 1000;

function emptyState() {
  return {version: STATE_VERSION, visitors: {}, sessions: {}, buckets: {}};
}

function sessionKey(visitorId, conversationId) {
  return `${visitorId}\n${conversationId}`;
}

function quotaView(session) {
  const used = session && Array.isArray(session.completed) ? session.completed.length : 0;
  const remaining = Math.max(0, TURN_LIMIT - used);
  return {limit: TURN_LIMIT, used, remaining, exhausted: remaining === 0};
}

function blankQuota() {
  return {limit: TURN_LIMIT, used: 0, remaining: TURN_LIMIT, exhausted: false};
}

function durableState(state) {
  const sessions = {};
  for (const [key, session] of Object.entries(state.sessions)) {
    sessions[key] = {
      token: session.token,
      expiresAt: session.expiresAt,
      createdAt: session.createdAt,
      completed: session.completed.slice(),
    };
  }
  return {
    version: STATE_VERSION,
    visitors: state.visitors,
    sessions,
    buckets: state.buckets,
  };
}

function atomicWrite(filePath, state) {
  const directory = path.dirname(filePath);
  fs.mkdirSync(directory, {recursive: true});
  const tempPath = path.join(directory, `.${path.basename(filePath)}.${process.pid}.tmp`);
  fs.writeFileSync(tempPath, JSON.stringify(durableState(state)), {mode: 0o600});
  try {
    fs.renameSync(tempPath, filePath);
  } catch (error) {
    fs.rmSync(filePath, {force: true});
    fs.renameSync(tempPath, filePath);
  }
  try {
    fs.chmodSync(filePath, 0o600);
  } catch {
    // Windows does not honor POSIX modes. Linux deployments still tighten the file.
  }
}

function loadState(filePath) {
  if (!fs.existsSync(filePath)) {
    const state = emptyState();
    atomicWrite(filePath, state);
    return state;
  }
  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    throw new Error('The gateway state file cannot be read.');
  }
  if (!parsed || parsed.version !== STATE_VERSION || typeof parsed.visitors !== 'object' || typeof parsed.sessions !== 'object') {
    throw new Error('The gateway state file is not compatible.');
  }
  const state = emptyState();
  state.visitors = parsed.visitors && !Array.isArray(parsed.visitors) ? parsed.visitors : {};
  state.buckets = parsed.buckets && typeof parsed.buckets === 'object' && !Array.isArray(parsed.buckets) ? parsed.buckets : {};
  const sessions = parsed.sessions && !Array.isArray(parsed.sessions) ? parsed.sessions : {};
  for (const [key, session] of Object.entries(sessions)) {
    if (!session || typeof session.token !== 'string' || !session.token) {
      continue;
    }
    state.sessions[key] = {
      token: session.token,
      expiresAt: typeof session.expiresAt === 'string' ? session.expiresAt : '',
      createdAt: Number.isInteger(session.createdAt) ? session.createdAt : 0,
      completed: Array.isArray(session.completed)
        ? session.completed.filter((turnId) => typeof turnId === 'string')
        : [],
      pending: [],
    };
  }
  return state;
}

function createGatewayStore(filePath, rememberSecret) {
  const state = loadState(filePath);
  const inflight = [];
  let writes = 0;

  const persist = () => {
    writes += 1;
    atomicWrite(filePath, state);
  };

  const pruneBuckets = (now) => {
    for (const [key, bucket] of Object.entries(state.buckets)) {
      if (!bucket || now - bucket.start > DAY_MS) {
        delete state.buckets[key];
      }
    }
  };

  const pruneVisitors = (now) => {
    for (const [visitorId, visitor] of Object.entries(state.visitors)) {
      if (!visitor || !Number.isInteger(visitor.exp) || visitor.exp <= now) {
        delete state.visitors[visitorId];
        for (const key of Object.keys(state.sessions)) {
          if (key.startsWith(`${visitorId}\n`)) {
            delete state.sessions[key];
          }
        }
      }
    }
  };

  return {
    blankQuota,
    quotaFor(visitorId, conversationId) {
      return quotaView(state.sessions[sessionKey(visitorId, conversationId)]);
    },
    issueVisitor(secret, ttlMs, now = Date.now()) {
      pruneVisitors(now);
      if (Object.keys(state.visitors).length > 20000) {
        return null;
      }
      const visitorId = `vis_${crypto.randomBytes(16).toString('hex')}`;
      const jti = crypto.randomBytes(16).toString('hex');
      const exp = now + ttlMs;
      const token = signVisitorToken({v: visitorId, j: jti, iat: now, exp}, secret);
      state.visitors[visitorId] = {jti, exp};
      persist();
      if (typeof rememberSecret === 'function') {
        rememberSecret(token);
      }
      return {visitorId, token, exp};
    },
    verifyVisitor(token, secret, now = Date.now()) {
      const payload = verifyVisitorToken(token, secret, now);
      if (!payload) {
        return {ok: false};
      }
      const record = state.visitors[payload.v];
      if (!record || record.jti !== payload.j || !Number.isInteger(record.exp) || record.exp <= now) {
        return {ok: false};
      }
      if (!VISITOR_ID.test(payload.v)) {
        return {ok: false};
      }
      return {ok: true, visitorId: payload.v};
    },
    take(key, limit, windowMs, now = Date.now()) {
      pruneBuckets(now);
      let bucket = state.buckets[key];
      if (!bucket || now - bucket.start >= windowMs) {
        if (!bucket && Object.keys(state.buckets).length >= MAX_BUCKETS) {
          return {ok: false, retryAfter: 60};
        }
        bucket = {start: now, count: 0};
        state.buckets[key] = bucket;
      }
      if (bucket.count >= limit) {
        return {ok: false, retryAfter: Math.max(1, Math.ceil((bucket.start + windowMs - now) / 1000))};
      }
      bucket.count += 1;
      persist();
      return {ok: true, retryAfter: 0};
    },
    saveSession({visitorId, conversationId, token, expiresAt, now = Date.now()}) {
      const key = sessionKey(visitorId, conversationId);
      state.sessions[key] = {
        token,
        expiresAt: typeof expiresAt === 'string' ? expiresAt.slice(0, 80) : '',
        createdAt: now,
        completed: [],
        pending: [],
      };
      persist();
      if (typeof rememberSecret === 'function') {
        rememberSecret(token);
      }
      return quotaView(state.sessions[key]);
    },
    sessionFor(visitorId, conversationId, now = Date.now()) {
      const session = state.sessions[sessionKey(visitorId, conversationId)];
      if (!session) {
        return null;
      }
      if (session.expiresAt) {
        const exp = Date.parse(session.expiresAt);
        if (Number.isFinite(exp) && exp <= now) {
          return null;
        }
      }
      return session;
    },
    beginTurn(visitorId, conversationId, turnId) {
      const session = state.sessions[sessionKey(visitorId, conversationId)];
      if (!session) {
        return {ok: false, quota: blankQuota()};
      }
      if (session.completed.includes(turnId) || session.pending.includes(turnId)) {
        return {ok: true, replay: true, quota: quotaView(session)};
      }
      if (session.completed.length + session.pending.length >= TURN_LIMIT) {
        return {ok: false, quota: quotaView(session)};
      }
      session.pending.push(turnId);
      return {ok: true, replay: false, quota: quotaView(session)};
    },
    completeTurn(visitorId, conversationId, turnId) {
      const session = state.sessions[sessionKey(visitorId, conversationId)];
      if (!session) {
        return blankQuota();
      }
      session.pending = session.pending.filter((id) => id !== turnId);
      if (!session.completed.includes(turnId)) {
        session.completed.push(turnId);
      }
      persist();
      return quotaView(session);
    },
    releaseTurn(visitorId, conversationId, turnId) {
      const session = state.sessions[sessionKey(visitorId, conversationId)];
      if (!session || session.completed.includes(turnId)) {
        return quotaView(session);
      }
      session.pending = session.pending.filter((id) => id !== turnId);
      return quotaView(session);
    },
    acquireChat(visitorId, limits, now = Date.now()) {
      for (let index = inflight.length - 1; index >= 0; index -= 1) {
        if (now - inflight[index].at >= 180000) {
          inflight.splice(index, 1);
        }
      }
      const mine = inflight.filter((entry) => entry.visitorId === visitorId).length;
      if (mine >= limits.visitorChatConcurrency || inflight.length >= limits.globalChatConcurrency) {
        return {ok: false, release() {}};
      }
      const entry = {visitorId, at: now};
      inflight.push(entry);
      let released = false;
      return {
        ok: true,
        release() {
          if (released) {
            return;
          }
          released = true;
          const index = inflight.indexOf(entry);
          if (index !== -1) {
            inflight.splice(index, 1);
          }
        },
      };
    },
    rememberedWrites() {
      return writes;
    },
  };
}

module.exports = {
  TURN_LIMIT,
  MAX_REMEMBERED_SECRETS,
  createGatewayStore,
  quotaView,
  blankQuota,
};
