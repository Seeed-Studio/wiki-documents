'use strict';

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const {signVisitorToken, verifyVisitorToken, VISITOR_ID} = require('./visitorToken.cjs');

const DEFAULT_TURN_LIMIT = 5;
const DEFAULT_MAX_VISITORS = 1000000;
const STATE_VERSION = 1;
const MAX_REMEMBERED_SECRETS = 500;
const DAY_MS = 24 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;
const SWEEP_MS = 30 * 1000;
const VISITOR_SWEEP_MS = HOUR_MS;

// Minute windows (availability and per-request limits) live in memory only; a restart forgets them. Session,
// credential and ticket windows are also written to SQLite so a restart keeps hourly and daily limits.
function bucketRank(key) {
  if (key.startsWith('avail:') || key.startsWith('req:')) {
    return 'low';
  }
  return 'high';
}

function rememberedWindow(key, bucket) {
  if (bucket && Number.isInteger(bucket.windowMs) && bucket.windowMs > 0) {
    return bucket.windowMs;
  }
  if (key.startsWith('avail:') || key.startsWith('req:')) {
    return MINUTE_MS;
  }
  if (key.includes(':day:')) {
    return DAY_MS;
  }
  if (key.startsWith('session:') || key.startsWith('issue:')) {
    return HOUR_MS;
  }
  return DAY_MS;
}

function sessionKey(visitorId, conversationId) {
  return `${visitorId}\n${conversationId}`;
}

function turnLimitOf(value) {
  return Number.isInteger(value) && value > 0 ? value : DEFAULT_TURN_LIMIT;
}

function quotaView(completed, turnLimit) {
  const limit = turnLimitOf(turnLimit);
  const used = Array.isArray(completed) ? completed.length : 0;
  const remaining = Math.max(0, limit - used);
  return {limit, used, remaining, exhausted: remaining === 0};
}

function blankQuota(turnLimit) {
  return quotaView([], turnLimit);
}

function defaultDbPath(stateFile) {
  return stateFile.endsWith('.json') ? `${stateFile.slice(0, -'.json'.length)}.sqlite` : `${stateFile}.sqlite`;
}

function openDatabase(dbPath) {
  fs.mkdirSync(path.dirname(dbPath), {recursive: true, mode: 0o700});
  const {DatabaseSync} = require('node:sqlite');
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode=WAL;
    PRAGMA synchronous=NORMAL;
    PRAGMA busy_timeout=3000;
    CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS visitors (id TEXT PRIMARY KEY, jti TEXT NOT NULL, exp INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS visitors_exp ON visitors (exp);
    CREATE TABLE IF NOT EXISTS sessions (
      visitor_id TEXT NOT NULL, conversation_id TEXT NOT NULL, token TEXT NOT NULL, expires_at TEXT NOT NULL,
      created_at INTEGER NOT NULL, completed TEXT NOT NULL, PRIMARY KEY (visitor_id, conversation_id)
    );
    CREATE TABLE IF NOT EXISTS buckets (key TEXT PRIMARY KEY, start INTEGER NOT NULL, count INTEGER NOT NULL, window_ms INTEGER NOT NULL);
  `);
  try {
    fs.chmodSync(dbPath, 0o600);
  } catch {
    // Windows does not honor POSIX modes. Linux deployments still tighten the file.
  }
  return db;
}

/** Imports a version 1 state.json into an empty database, then keeps the JSON file beside it as a backup. */
function migrateStateFile(db, stateFile, now) {
  if (!stateFile || !fs.existsSync(stateFile)) {
    return null;
  }
  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
  } catch {
    throw new Error('The gateway state file cannot be read.');
  }
  if (!parsed || parsed.version !== STATE_VERSION || typeof parsed.visitors !== 'object' || typeof parsed.sessions !== 'object') {
    throw new Error('The gateway state file is not compatible.');
  }
  const counts = {visitors: 0, sessions: 0, buckets: 0};
  const addVisitor = db.prepare('INSERT OR REPLACE INTO visitors (id, jti, exp) VALUES (?, ?, ?)');
  const addSession = db.prepare('INSERT OR REPLACE INTO sessions VALUES (?, ?, ?, ?, ?, ?)');
  const addBucket = db.prepare('INSERT OR REPLACE INTO buckets VALUES (?, ?, ?, ?)');
  db.exec('BEGIN IMMEDIATE');
  try {
    for (const [visitorId, visitor] of Object.entries(parsed.visitors || {})) {
      if (visitor && typeof visitor.jti === 'string' && Number.isInteger(visitor.exp) && visitor.exp > now) {
        addVisitor.run(visitorId, visitor.jti, visitor.exp);
        counts.visitors += 1;
      }
    }
    for (const [key, session] of Object.entries(parsed.sessions || {})) {
      const split = key.indexOf('\n');
      if (split <= 0 || !session || typeof session.token !== 'string' || !session.token) {
        continue;
      }
      const completed = Array.isArray(session.completed) ? session.completed.filter((turnId) => typeof turnId === 'string') : [];
      addSession.run(key.slice(0, split), key.slice(split + 1), session.token,
        typeof session.expiresAt === 'string' ? session.expiresAt : '',
        Number.isInteger(session.createdAt) ? session.createdAt : 0, JSON.stringify(completed));
      counts.sessions += 1;
    }
    for (const [key, bucket] of Object.entries(parsed.buckets || {})) {
      if (bucketRank(key) !== 'high' || !bucket || !Number.isInteger(bucket.start) || !Number.isInteger(bucket.count)) {
        continue;
      }
      const windowMs = rememberedWindow(key, bucket);
      if (now - bucket.start < windowMs) {
        addBucket.run(key, bucket.start, bucket.count, windowMs);
        counts.buckets += 1;
      }
    }
    db.prepare('INSERT OR REPLACE INTO meta VALUES (?, ?)').run('migrated_from', JSON.stringify({file: stateFile, at: now, ...counts}));
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
  fs.renameSync(stateFile, `${stateFile}.migrated-${now}`);
  return counts;
}

/**
 * Visitors, sessions and their completed turns, and rate-limit counters. Durable rows live in SQLite (WAL), written a
 * row at a time; minute-window counters live in memory and are swept every thirty seconds.
 */
function createGatewayStore(filePath, rememberSecret, options = {}) {
  const dbPath = options.dbPath || defaultDbPath(filePath);
  const fresh = !fs.existsSync(dbPath);
  const db = openDatabase(dbPath);
  const now0 = Date.now();
  const migrated = fresh ? migrateStateFile(db, filePath, now0) : null;

  const statements = {
    visitor: db.prepare('SELECT jti, exp FROM visitors WHERE id = ?'),
    addVisitor: db.prepare('INSERT INTO visitors (id, jti, exp) VALUES (?, ?, ?)'),
    countVisitors: db.prepare('SELECT COUNT(*) AS count FROM visitors'),
    expireVisitors: db.prepare('DELETE FROM visitors WHERE exp <= ?'),
    orphanSessions: db.prepare('DELETE FROM sessions WHERE visitor_id NOT IN (SELECT id FROM visitors)'),
    session: db.prepare('SELECT token, expires_at, created_at, completed FROM sessions WHERE visitor_id = ? AND conversation_id = ?'),
    saveSession: db.prepare(`INSERT INTO sessions VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(visitor_id, conversation_id) DO UPDATE SET token = excluded.token, expires_at = excluded.expires_at,
      created_at = excluded.created_at, completed = excluded.completed`),
    completeTurn: db.prepare('UPDATE sessions SET completed = ? WHERE visitor_id = ? AND conversation_id = ?'),
    buckets: db.prepare('SELECT key, start, count, window_ms FROM buckets'),
    saveBucket: db.prepare('INSERT INTO buckets VALUES (?, ?, ?, ?) ON CONFLICT(key) DO UPDATE SET start = excluded.start, count = excluded.count, window_ms = excluded.window_ms'),
    dropBucket: db.prepare('DELETE FROM buckets WHERE key = ?'),
    expireBuckets: db.prepare('DELETE FROM buckets WHERE start + window_ms <= ?'),
  };

  const buckets = new Map();
  for (const row of statements.buckets.all()) {
    if (now0 - row.start < row.window_ms) {
      buckets.set(row.key, {start: row.start, count: row.count, windowMs: row.window_ms});
    }
  }
  const pending = new Map();
  let visitorCount = Number(statements.countVisitors.get().count) || 0;
  let writes = 0;
  let lastVisitorSweep = now0;

  const persistBucket = (key, bucket) => {
    if (bucketRank(key) !== 'high') {
      return;
    }
    writes += 1;
    if (bucket) {
      statements.saveBucket.run(key, bucket.start, bucket.count, bucket.windowMs);
    } else {
      statements.dropBucket.run(key);
    }
  };

  const sweep = (now = Date.now()) => {
    for (const [key, bucket] of buckets) {
      if (now - bucket.start >= rememberedWindow(key, bucket)) {
        buckets.delete(key);
      }
    }
    statements.expireBuckets.run(now);
    if (now - lastVisitorSweep >= VISITOR_SWEEP_MS) {
      lastVisitorSweep = now;
      statements.expireVisitors.run(now);
      statements.orphanSessions.run();
      visitorCount = Number(statements.countVisitors.get().count) || 0;
    }
  };
  const sweeper = setInterval(sweep, SWEEP_MS);
  if (typeof sweeper.unref === 'function') {
    sweeper.unref();
  }

  const readSession = (visitorId, conversationId) => {
    const row = statements.session.get(visitorId, conversationId);
    if (!row) {
      return null;
    }
    let completed = [];
    try {
      completed = JSON.parse(row.completed);
    } catch {
      completed = [];
    }
    return {
      token: row.token,
      expiresAt: row.expires_at,
      createdAt: row.created_at,
      completed: Array.isArray(completed) ? completed.filter((turnId) => typeof turnId === 'string') : [],
    };
  };

  const pendingFor = (visitorId, conversationId) => pending.get(sessionKey(visitorId, conversationId)) || new Set();

  const clearPending = (visitorId, conversationId, turnId) => {
    const key = sessionKey(visitorId, conversationId);
    const set = pending.get(key);
    if (set) {
      set.delete(turnId);
      if (!set.size) {
        pending.delete(key);
      }
    }
  };

  return {
    blankQuota,
    migrated,
    dbPath,
    quotaFor(visitorId, conversationId, turnLimit) {
      const session = readSession(visitorId, conversationId);
      return quotaView(session ? session.completed : [], turnLimit);
    },
    issueVisitor(secret, ttlMs, now = Date.now(), maxVisitors = DEFAULT_MAX_VISITORS) {
      if (visitorCount >= maxVisitors) {
        lastVisitorSweep = 0;
        sweep(now);
        if (visitorCount >= maxVisitors) {
          return null;
        }
      }
      const visitorId = `vis_${crypto.randomBytes(16).toString('hex')}`;
      const jti = crypto.randomBytes(16).toString('hex');
      const exp = now + ttlMs;
      const token = signVisitorToken({v: visitorId, j: jti, iat: now, exp}, secret);
      statements.addVisitor.run(visitorId, jti, exp);
      visitorCount += 1;
      writes += 1;
      if (typeof rememberSecret === 'function') {
        rememberSecret(token);
      }
      return {visitorId, token, exp};
    },
    verifyVisitor(token, secret, now = Date.now()) {
      const payload = verifyVisitorToken(token, secret, now);
      if (!payload || !VISITOR_ID.test(payload.v)) {
        return {ok: false};
      }
      const record = statements.visitor.get(payload.v);
      if (!record || record.jti !== payload.j || !Number.isInteger(record.exp) || record.exp <= now) {
        return {ok: false};
      }
      return {ok: true, visitorId: payload.v};
    },
    take(key, limit, windowMs, now = Date.now()) {
      let bucket = buckets.get(key);
      if (!bucket || now - bucket.start >= windowMs) {
        bucket = {start: now, count: 0, windowMs};
        buckets.set(key, bucket);
      }
      if (bucket.count >= limit) {
        return {
          ok: false,
          retryAfter: Math.max(1, Math.ceil((bucket.start + windowMs - now) / 1000)),
          saturated: false,
        };
      }
      bucket.count += 1;
      bucket.windowMs = windowMs;
      persistBucket(key, bucket);
      return {ok: true, retryAfter: 0, saturated: false};
    },
    release(key, now = Date.now()) {
      const bucket = buckets.get(key);
      if (!bucket) {
        return;
      }
      if (now - bucket.start >= rememberedWindow(key, bucket)) {
        buckets.delete(key);
        persistBucket(key, null);
        return;
      }
      bucket.count = Math.max(0, (bucket.count || 0) - 1);
      if (bucket.count === 0) {
        buckets.delete(key);
        persistBucket(key, null);
      } else {
        persistBucket(key, bucket);
      }
    },
    active(key, now = Date.now()) {
      const bucket = buckets.get(key);
      if (!bucket) {
        return false;
      }
      return now - bucket.start < rememberedWindow(key, bucket);
    },
    counters() {
      return {buckets: buckets.size, visitors: visitorCount, pendingTurns: [...pending.values()].reduce((total, set) => total + set.size, 0)};
    },
    saveSession({visitorId, conversationId, token, expiresAt, turnLimit, now = Date.now()}) {
      statements.saveSession.run(visitorId, conversationId, token,
        typeof expiresAt === 'string' ? expiresAt.slice(0, 80) : '', now, '[]');
      pending.delete(sessionKey(visitorId, conversationId));
      writes += 1;
      if (typeof rememberSecret === 'function') {
        rememberSecret(token);
      }
      return quotaView([], turnLimit);
    },
    sessionFor(visitorId, conversationId, now = Date.now()) {
      const session = readSession(visitorId, conversationId);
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
    beginTurn(visitorId, conversationId, turnId, turnLimit) {
      const session = readSession(visitorId, conversationId);
      if (!session) {
        return {ok: false, quota: blankQuota(turnLimit)};
      }
      const waiting = pendingFor(visitorId, conversationId);
      if (session.completed.includes(turnId) || waiting.has(turnId)) {
        return {ok: true, replay: true, quota: quotaView(session.completed, turnLimit)};
      }
      if (session.completed.length + waiting.size >= turnLimitOf(turnLimit)) {
        return {ok: false, quota: quotaView(session.completed, turnLimit)};
      }
      waiting.add(turnId);
      pending.set(sessionKey(visitorId, conversationId), waiting);
      return {ok: true, replay: false, quota: quotaView(session.completed, turnLimit)};
    },
    completeTurn(visitorId, conversationId, turnId, turnLimit) {
      clearPending(visitorId, conversationId, turnId);
      const session = readSession(visitorId, conversationId);
      if (!session) {
        return blankQuota(turnLimit);
      }
      if (!session.completed.includes(turnId)) {
        session.completed.push(turnId);
        statements.completeTurn.run(JSON.stringify(session.completed), visitorId, conversationId);
        writes += 1;
      }
      return quotaView(session.completed, turnLimit);
    },
    releaseTurn(visitorId, conversationId, turnId, turnLimit) {
      const session = readSession(visitorId, conversationId);
      if (!session || session.completed.includes(turnId)) {
        clearPending(visitorId, conversationId, turnId);
        return quotaView(session ? session.completed : [], turnLimit);
      }
      clearPending(visitorId, conversationId, turnId);
      return quotaView(session.completed, turnLimit);
    },
    sweep,
    rememberedWrites() {
      return writes;
    },
    close() {
      clearInterval(sweeper);
      db.close();
    },
  };
}

module.exports = {
  DEFAULT_TURN_LIMIT,
  MAX_REMEMBERED_SECRETS,
  createGatewayStore,
  defaultDbPath,
  quotaView,
  blankQuota,
};
