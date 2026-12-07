'use strict';

const http = require('http');
const fs = require('fs');
const net = require('net');
const path = require('path');
const {fileURLToPath} = require('url');
const {BUSY_MESSAGE, SESSION_MESSAGE} = require('./agentMock.cjs');
const {
  isPublicId,
  normalizeSupportRequest,
  notConfiguredBody,
  pipeAgentChat,
  readChatModel,
  realIntegration,
  requestAgentFeedback,
  requestAgentSession,
  requestAgentSupport,
  requestAnswerActions,
  writeDisabledBody,
} = require('./agentUpstream.cjs');
const {composePolicy, countryAllowed, inspectClient, redactText} = require('./gatewayPolicy.cjs');
const {MAX_REMEMBERED_SECRETS, createGatewayStore} = require('./gatewayStore.cjs');
const {VISITOR_HEADER} = require('./visitorToken.cjs');

const AGENT_ROUTES = new Set([
  '/api/wiki-ai/agent/sessions',
  '/api/wiki-ai/agent/chat',
  '/api/wiki-ai/agent/feedback',
  '/api/wiki-ai/agent/answer-actions',
  '/api/wiki-ai/agent/support-tickets',
]);
const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;
const DEFAULT_VISITOR_TTL_MS = 30 * DAY_MS;
const JSON_NO_STORE_HEADERS = {
  'Cache-Control': 'private, no-store',
  'CDN-Cache-Control': 'no-store',
  'Surrogate-Control': 'no-store',
  Pragma: 'no-cache',
  Expires: '0',
};
const STREAM_CDN_BYPASS_HEADERS = {
  'CDN-Cache-Control': 'no-store',
  'Surrogate-Control': 'no-store',
  Pragma: 'no-cache',
  Expires: '0',
};

function assertBindableHost(host) {
  if (net.isIP(host) !== 4 || host === '0.0.0.0') {
    throw new Error('The gateway must bind to one specific IPv4 address.');
  }
}

function isLoopbackUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' && url.hostname === '127.0.0.1' && !url.username && !url.password;
  } catch {
    return false;
  }
}

function samePath(left, right) {
  const a = path.resolve(left);
  const b = path.resolve(right);
  if (process.platform === 'win32') {
    return a.toLowerCase() === b.toLowerCase();
  }
  return a === b;
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function fileHasSecret(parsed) {
  const agent = parsed && parsed.agent;
  const values = [parsed && parsed.apiKey, parsed && parsed.visitorSecret, agent && agent.apiKey];
  return values.some((value) => typeof value === 'string' && value.trim());
}

function envFlag(value, fallback) {
  if (typeof value !== 'string' || !value.trim()) {
    return fallback;
  }
  const text = value.trim().toLowerCase();
  if (text === '1' || text === 'true' || text === 'real') {
    return true;
  }
  if (text === '0' || text === 'false' || text === 'mock') {
    return false;
  }
  return fallback;
}

function buildAgent(parsed, env) {
  const section = parsed.agent && typeof parsed.agent === 'object' && !Array.isArray(parsed.agent) ? parsed.agent : {};
  const upstreamUrl = typeof section.upstreamUrl === 'string' ? section.upstreamUrl.trim() : '';
  const apiKey = typeof env.WIKI_AI_AGENT_API_KEY === 'string' ? env.WIKI_AI_AGENT_API_KEY.trim() : '';
  const loopback = isLoopbackUrl(upstreamUrl);
  const ready = Boolean(loopback && apiKey);
  return {
    mode: 'real',
    enabled: true,
    ready,
    upstreamUrl: loopback ? upstreamUrl.replace(/\/$/, '') : '',
    apiKey: ready ? apiKey : '',
    feedbackWrite: envFlag(env.WIKI_AI_AGENT_FEEDBACK_ENABLED, section.feedbackEnabled === true),
    supportWrite: envFlag(env.WIKI_AI_AGENT_SUPPORT_ENABLED, section.supportEnabled === true),
  };
}

function loadGatewayConfig(explicitPath, env = process.env) {
  const examplePath = path.join(__dirname, 'gateway.config.example.json');
  const requested = explicitPath || env.WIKI_AI_GATEWAY_CONFIG || path.join(__dirname, 'gateway.config.local.json');
  const configPath = explicitPath instanceof URL ? fileURLToPath(explicitPath) : path.resolve(String(requested));
  if (samePath(configPath, examplePath)) {
    throw new Error('Refusing to start from the example gateway config.');
  }
  const parsed = readJson(configPath);
  if (fileHasSecret(parsed)) {
    throw new Error('Gateway secrets must be provided through environment variables.');
  }
  assertBindableHost(parsed.listenHost);
  const agentSection = parsed.agent && typeof parsed.agent === 'object' ? parsed.agent : {};
  const rawUpstream = typeof agentSection.upstreamUrl === 'string' ? agentSection.upstreamUrl.trim() : '';
  if (rawUpstream && !isLoopbackUrl(rawUpstream)) {
    throw new Error('The agent upstream must use http://127.0.0.1.');
  }
  const agent = buildAgent(parsed, env);
  const visitorSecret = typeof env.WIKI_AI_VISITOR_SECRET === 'string' ? env.WIKI_AI_VISITOR_SECRET.trim() : '';
  const runtime = {
    visitorSecret,
    agentReady: agent.ready,
    upstreamLoopback: agent.ready,
    listenHost: parsed.listenHost,
  };
  let cached = {stamp: '', policy: null};
  const readPolicy = () => {
    let stamp = '';
    let source = parsed;
    try {
      const stat = fs.statSync(configPath);
      stamp = `${stat.mtimeMs}:${stat.size}`;
      if (cached.policy && cached.stamp === stamp) {
        return cached.policy;
      }
      source = readJson(configPath);
      if (fileHasSecret(source)) {
        throw new Error('secret');
      }
    } catch {
      const closed = composePolicy({open: false, emergencyClosed: true}, runtime);
      cached = {stamp, policy: closed};
      return closed;
    }
    const policy = composePolicy(source, runtime);
    cached = {stamp, policy};
    return policy;
  };
  return {
    listenHost: parsed.listenHost,
    listenPort: Number.isInteger(parsed.listenPort) ? parsed.listenPort : 8787,
    stateFile: typeof parsed.stateFile === 'string' && parsed.stateFile.trim() ? parsed.stateFile.trim() : '',
    allowedHosts: Array.isArray(parsed.allowedHosts) ? parsed.allowedHosts.filter((host) => typeof host === 'string') : [],
    visitorSecret,
    visitorTtlMs:
      Number.isInteger(parsed.visitorTtlSeconds) && parsed.visitorTtlSeconds >= 60
        ? parsed.visitorTtlSeconds * 1000
        : DEFAULT_VISITOR_TTL_MS,
    agent,
    readPolicy,
  };
}

function sendJson(res, status, payload, extraHeaders) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Content-Length': Buffer.byteLength(body),
    ...(extraHeaders || {}),
    ...JSON_NO_STORE_HEADERS,
  });
  res.end(body);
}

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    Vary: 'Origin',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': `Content-Type, Accept, ${VISITOR_HEADER}`,
    'Access-Control-Expose-Headers': VISITOR_HEADER,
    'Access-Control-Max-Age': '600',
    'Referrer-Policy': 'no-referrer',
  };
}

function hostAllowed(hostHeader, bound, allowedHosts) {
  const host = String(hostHeader || '').trim().toLowerCase();
  if (!host || host.includes('/') || host.includes(' ')) {
    return false;
  }
  const boundName = bound && bound.address && bound.port ? `${bound.address}:${bound.port}`.toLowerCase() : '';
  if (boundName && host === boundName) {
    return true;
  }
  return (allowedHosts || []).some((item) => String(item).trim().toLowerCase() === host);
}

function discard(req) {
  if (req && typeof req.resume === 'function') {
    req.resume();
  }
}

function contentTooLarge(req, max) {
  const length = Number(req.headers['content-length']);
  return Number.isFinite(length) && length > max;
}

function readLimitedBody(req, max) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let settled = false;
    const fail = (error) => {
      if (settled) {
        return;
      }
      settled = true;
      reject(error);
    };
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > max) {
        req.pause();
        fail(Object.assign(new Error('payload_too_large'), {status: 413, code: 'payload_too_large'}));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!settled) {
        settled = true;
        resolve(Buffer.concat(chunks));
      }
    });
    req.on('error', fail);
  });
}

function closedBody() {
  return {error: {message: 'Wiki AI is not available right now.', code: 'closed'}};
}

function rateBody() {
  return {error: {message: 'Too many requests. Please wait and try again.', code: 'rate_limited'}};
}

function visitorBody() {
  return {error: {message: 'This browser session is not valid. Start a new chat.', code: 'visitor_invalid'}};
}

function quotaBody(quota) {
  return {
    error: {message: 'Conversation limit reached.', code: 'quota_exhausted'},
    quota,
  };
}

function publicHeaders(originHeaders, extra) {
  return {...(originHeaders || {}), ...(extra || {})};
}

function visitorHeader(token) {
  return token ? {[VISITOR_HEADER]: token} : {};
}

function attachQuota(res, turnId, onResult) {
  const originalWrite = res.write;
  let pending = '';
  let settled = false;
  const consider = (text) => {
    pending += text;
    let index = pending.indexOf('\n');
    while (index !== -1) {
      const line = pending.slice(0, index).trim();
      pending = pending.slice(index + 1);
      index = pending.indexOf('\n');
      if (!line || settled) {
        continue;
      }
      try {
        const event = JSON.parse(line);
        if (event && event.type === 'result' && event.result && event.result.turnId === turnId) {
          const quota = onResult();
          settled = true;
          originalWrite.call(res, `${JSON.stringify({type: 'quota', quota})}\n`);
        }
      } catch {
        // Non-JSON lines are still forwarded unchanged.
      }
    }
  };
  res.write = function write(chunk, ...args) {
    if (chunk != null) {
      consider(Buffer.isBuffer(chunk) ? chunk.toString('utf8') : String(chunk));
    }
    return originalWrite.call(res, chunk, ...args);
  };
  return {
    settled() {
      return settled;
    },
  };
}

function createGatewayServer(config) {
  if (!config || typeof config.stateFile !== 'string' || !config.stateFile) {
    throw new Error('The gateway state file is not configured.');
  }
  const secrets = [];
  const rememberSecret = (secret) => {
    if (typeof secret !== 'string' || secret.length < 8 || secrets.includes(secret)) {
      return;
    }
    secrets.push(secret);
    if (secrets.length > MAX_REMEMBERED_SECRETS) {
      secrets.splice(0, secrets.length - MAX_REMEMBERED_SECRETS);
    }
  };
  rememberSecret(config.agent && config.agent.apiKey);
  rememberSecret(config.visitorSecret);
  const store = createGatewayStore(config.stateFile, rememberSecret);
  const readPolicy = typeof config.readPolicy === 'function' ? config.readPolicy : () => config.policy;
  const logEvent = (event) => {
    const line = redactText(
      JSON.stringify({ts: new Date().toISOString(), service: 'wiki-ai-gateway', ...event}),
      secrets,
    );
    console.log(line);
  };

  const server = http.createServer((req, res) => {
    const started = Date.now();
    const requestUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const pathname = requestUrl.pathname;
    const policy = readPolicy() || composePolicy({open: false}, {});
    const bound = server.address();
    if (!hostAllowed(req.headers.host, bound, config.allowedHosts)) {
      sendJson(res, 403, {error: {message: 'Unexpected host.', code: 'bad_host'}});
      logEvent({event: 'reject', status: 403, path: pathname, ms: Date.now() - started});
      return;
    }
    if (req.method === 'GET' && pathname === '/healthz') {
      sendJson(res, 200, {ok: true});
      logEvent({event: 'health', status: 200, path: pathname, ms: Date.now() - started});
      return;
    }

    const origin = typeof req.headers.origin === 'string' ? req.headers.origin : '';
    const originAllowed = Boolean(origin) && policy.allowedOrigins.includes(origin);
    const headers = originAllowed ? corsHeaders(origin) : undefined;
    if (pathname === '/api/wiki-ai/availability') {
      handleAvailability({req, res, policy, headers, origin, originAllowed, store, logEvent, started, pathname});
      return;
    }
    if (!AGENT_ROUTES.has(pathname)) {
      discard(req);
      sendJson(res, 404, {error: {message: 'Not found.', code: 'not_found'}}, headers);
      logEvent({event: 'reject', status: 404, path: pathname, ms: Date.now() - started});
      return;
    }
    if (!originAllowed) {
      discard(req);
      sendJson(res, 403, {error: {message: 'Origin is not allowed.', code: 'bad_origin'}});
      logEvent({event: 'reject', status: 403, path: pathname, ms: Date.now() - started});
      return;
    }
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {...(headers || {}), ...JSON_NO_STORE_HEADERS});
      res.end();
      logEvent({event: 'preflight', status: 204, path: pathname, ms: Date.now() - started});
      return;
    }
    handleAgent({
      config,
      store,
      policy,
      req,
      res,
      headers,
      pathname,
      requestUrl,
      logEvent,
      started,
    });
  });
  return server;
}

function handleAvailability({req, res, policy, headers, origin, originAllowed, store, logEvent, started, pathname}) {
  if (req.method === 'OPTIONS') {
    if (!originAllowed) {
      sendJson(res, 403, {error: {message: 'Origin is not allowed.', code: 'bad_origin'}});
      return;
    }
    res.writeHead(204, {...(headers || {}), ...JSON_NO_STORE_HEADERS});
    res.end();
    logEvent({event: 'preflight', status: 204, path: pathname, ms: Date.now() - started});
    return;
  }
  if (req.method !== 'GET') {
    sendJson(res, 405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}}, headers);
    return;
  }
  if (origin && !originAllowed) {
    sendJson(res, 403, {error: {message: 'Origin is not allowed.', code: 'bad_origin'}});
    logEvent({event: 'reject', status: 403, path: pathname, ms: Date.now() - started});
    return;
  }
  const client = inspectClient(req, policy);
  const limitKey = `avail:${client.ip || 'unknown'}`;
  const limit = policy.limits && policy.limits.availabilityPerMinute;
  if (limit && !store.take(limitKey, limit, MINUTE_MS).ok) {
    sendJson(res, 429, {enabled: false}, headers);
    logEvent({event: 'rate_limited', status: 429, path: pathname, ms: Date.now() - started});
    return;
  }
  const open = countryAllowed(policy, client);
  sendJson(
    res,
    200,
    open ? {enabled: true, supportEmailNotice: policy.supportEmailNotice === true} : {enabled: false},
    headers,
  );
  logEvent({
    event: 'availability',
    status: 200,
    path: pathname,
    open,
    country: client.country || '',
    ms: Date.now() - started,
  });
}

function limited(store, res, headers, key, limit, windowMs, extra) {
  const result = store.take(key, limit, windowMs);
  if (result.ok) {
    return false;
  }
  sendJson(res, 429, rateBody(), {
    ...publicHeaders(headers, extra),
    'Retry-After': String(result.retryAfter),
  });
  return true;
}

function handleAgent({config, store, policy, req, res, headers, pathname, requestUrl, logEvent, started}) {
  const limits = policy.limits || {};
  const client = inspectClient(req, policy);
  const reply = (status, payload, extra) => {
    sendJson(res, status, payload, publicHeaders(headers, extra));
    logEvent({event: 'agent', status, path: pathname, country: client.country || '', ms: Date.now() - started});
  };
  if (!countryAllowed(policy, client)) {
    discard(req);
    reply(403, closedBody());
    return;
  }
  const ipHit = store.take(`req:ip:${client.ip}`, limits.ipRequestsPerMinute, MINUTE_MS);
  if (!ipHit.ok) {
    discard(req);
    sendJson(res, 429, rateBody(), {...(headers || {}), 'Retry-After': String(ipHit.retryAfter)});
    logEvent({event: 'rate_limited', status: 429, path: pathname, ms: Date.now() - started});
    return;
  }
  const presented = headerValue(req, VISITOR_HEADER.toLowerCase());
  if (requestUrl.search && pathname !== '/api/wiki-ai/agent/answer-actions') {
    logEvent({event: 'query_ignored', status: 0, path: pathname, ms: Date.now() - started});
  }
  const auth = presented ? store.verifyVisitor(presented, config.visitorSecret) : {ok: false};
  if (pathname === '/api/wiki-ai/agent/sessions') {
    handleSession({config, store, policy, req, res, reply, headers, client, auth, presented, limits, logEvent, started, pathname});
    return;
  }
  if (!auth.ok) {
    discard(req);
    reply(401, visitorBody());
    return;
  }
  if (limited(store, res, headers, `req:vis:${auth.visitorId}`, limits.visitorRequestsPerMinute, MINUTE_MS)) {
    discard(req);
    logEvent({event: 'rate_limited', status: 429, path: pathname, ms: Date.now() - started});
    return;
  }
  const agent = config.agent;
  if (pathname === '/api/wiki-ai/agent/feedback' || pathname === '/api/wiki-ai/agent/support-tickets') {
    if ((pathname.endsWith('/feedback') && agent.feedbackWrite !== true) || (pathname.endsWith('/support-tickets') && agent.supportWrite !== true)) {
      discard(req);
      reply(403, writeDisabledBody(pathname.endsWith('/support-tickets') ? 'support' : 'feedback'));
      return;
    }
  }
  if (!agent.ready) {
    discard(req);
    reply(503, notConfiguredBody());
    return;
  }
  if (pathname === '/api/wiki-ai/agent/answer-actions') {
    handleActions({agent, store, req, res, reply, auth, requestUrl});
    return;
  }
  if (pathname === '/api/wiki-ai/agent/feedback') {
    handleFeedback({agent, store, req, res, reply, auth, limits});
    return;
  }
  if (pathname === '/api/wiki-ai/agent/support-tickets') {
    handleSupport({agent, store, req, res, reply, auth, client, limits, headers});
    return;
  }
  if (pathname === '/api/wiki-ai/agent/chat') {
    handleChat({agent, store, req, res, reply, headers, auth, limits, logEvent, started, pathname});
    return;
  }
  discard(req);
  reply(404, {error: {message: 'Not found.', code: 'not_found'}});
}

function headerValue(req, name) {
  const value = req.headers[name];
  if (Array.isArray(value)) {
    return '';
  }
  return typeof value === 'string' ? value.trim() : '';
}

function handleSession({config, store, policy, req, res, reply, headers, client, auth, presented, limits, logEvent, started, pathname}) {
  if (req.method !== 'POST') {
    discard(req);
    reply(405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}});
    return;
  }
  discard(req);
  let visitorId = '';
  let issuedToken = '';
  if (presented) {
    if (!auth.ok) {
      reply(401, visitorBody());
      return;
    }
    visitorId = auth.visitorId;
  } else {
    if (limited(store, res, headers, `issue:ip:${client.ip}`, limits.credentialIssuancePerHour, HOUR_MS)) {
      logEvent({event: 'rate_limited', status: 429, path: pathname, ms: Date.now() - started});
      return;
    }
    const issued = store.issueVisitor(config.visitorSecret, config.visitorTtlMs || DEFAULT_VISITOR_TTL_MS);
    if (!issued) {
      reply(503, {error: {message: 'Wiki AI is not available right now.', code: 'closed'}});
      return;
    }
    visitorId = issued.visitorId;
    issuedToken = issued.token;
  }
  const issuedHeaders = visitorHeader(issuedToken);
  if (
    limited(store, res, headers, `session:ip:hour:${client.ip}`, limits.ipSessionsPerHour, HOUR_MS, issuedHeaders) ||
    limited(store, res, headers, `session:ip:day:${client.ip}`, limits.ipSessionsPerDay, DAY_MS, issuedHeaders) ||
    limited(store, res, headers, `session:vis:${visitorId}`, limits.visitorSessionsPerHour, HOUR_MS, issuedHeaders) ||
    limited(store, res, headers, 'session:global', limits.globalSessionsPerMinute, MINUTE_MS, issuedHeaders)
  ) {
    logEvent({event: 'rate_limited', status: 429, path: pathname, ms: Date.now() - started});
    return;
  }
  requestAgentSession(config.agent)
    .then((result) => {
      if (res.writableEnded || res.headersSent) {
        return;
      }
      if (!result.ok) {
        reply(result.status, result.body, issuedHeaders);
        return;
      }
      const quota = store.saveSession({
        visitorId,
        conversationId: result.conversationId,
        token: result.token,
        expiresAt: result.expiresAt,
      });
      reply(
        201,
        {
          conversationId: result.conversationId,
          expiresAt: result.expiresAt,
          integration: realIntegration(config.agent),
          quota,
        },
        issuedHeaders,
      );
    })
    .catch(() => {
      if (!res.headersSent && !res.writableEnded) {
        reply(
          502,
          {
            error: {
              message: 'The real Wiki Agent upstream could not be reached. Mock answers are not used.',
              code: 'agent_upstream_unreachable',
            },
          },
          issuedHeaders,
        );
      }
    });
}

function requireSession(store, auth, conversationId) {
  if (!isPublicId(conversationId)) {
    return null;
  }
  return store.sessionFor(auth.visitorId, conversationId);
}

function handleActions({agent, store, req, res, reply, auth, requestUrl}) {
  if (req.method !== 'GET') {
    reply(405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}});
    return;
  }
  const conversationId = requestUrl.searchParams.get('conversationId') || '';
  const turnId = requestUrl.searchParams.get('turnId') || '';
  const attemptId = requestUrl.searchParams.get('attemptId') || '';
  const session = requireSession(store, auth, conversationId);
  if (!session || !isPublicId(turnId) || !isPublicId(attemptId)) {
    reply(403, {error: {message: SESSION_MESSAGE, code: 'session_unavailable'}});
    return;
  }
  requestAnswerActions(agent, {conversationId, turnId, attemptId, token: session.token})
    .then((result) => {
      if (!res.headersSent && !res.writableEnded) {
        reply(result.status, result.body);
      }
    })
    .catch(() => {
      if (!res.headersSent && !res.writableEnded) {
        reply(502, {
          error: {
            message: 'The real Wiki Agent upstream could not be reached. Mock answers are not used.',
            code: 'agent_upstream_unreachable',
          },
        });
      }
    });
}

function readJsonBody(req, max) {
  if (contentTooLarge(req, max)) {
    discard(req);
    return Promise.reject(Object.assign(new Error('payload_too_large'), {status: 413, code: 'payload_too_large'}));
  }
  return readLimitedBody(req, max).then((body) => {
    try {
      return JSON.parse(body.toString('utf8') || '{}');
    } catch {
      throw Object.assign(new Error('bad_json'), {status: 400, code: 'bad_json'});
    }
  });
}

function sendBodyError(reply, error) {
  const status = error.status || 400;
  reply(status, {
    error: {
      message: status === 413 ? 'Request body is too large.' : 'The request body could not be read.',
      code: error.code || 'bad_request',
    },
  });
}

function handleFeedback({agent, store, req, res, reply, auth, limits}) {
  if (req.method !== 'POST') {
    discard(req);
    reply(405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}});
    return;
  }
  readJsonBody(req, limits.maxBodyBytes)
    .then((payload) => {
      const conversationId = payload && payload.conversationId;
      const turnId = payload && payload.turnId;
      const attemptId = payload && payload.attemptId;
      const rating = payload && payload.rating;
      if (!isPublicId(turnId) || !isPublicId(attemptId) || (rating !== 'like' && rating !== 'dislike')) {
        reply(400, {error: {message: 'The request is invalid.', code: 'bad_request'}});
        return null;
      }
      const session = requireSession(store, auth, conversationId);
      if (!session) {
        reply(403, {error: {message: SESSION_MESSAGE, code: 'session_unavailable'}});
        return null;
      }
      return requestAgentFeedback(agent, {conversationId, turnId, attemptId, rating, token: session.token});
    })
    .then((result) => {
      if (!result || res.headersSent || res.writableEnded) {
        return;
      }
      reply(result.status, result.body);
    })
    .catch((error) => {
      if (!res.headersSent && !res.writableEnded) {
        sendBodyError(reply, error);
      }
    });
}

function handleSupport({agent, store, req, res, reply, auth, client, limits, headers}) {
  if (req.method !== 'POST') {
    discard(req);
    reply(405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}});
    return;
  }
  if (
    limited(store, res, headers, `ticket:ip:${client.ip}`, limits.ipTicketsPerHour, HOUR_MS) ||
    limited(store, res, headers, `ticket:vis:${auth.visitorId}`, limits.visitorTicketsPerHour, HOUR_MS)
  ) {
    discard(req);
    return;
  }
  readJsonBody(req, limits.maxBodyBytes)
    .then((payload) => {
      const parsed = normalizeSupportRequest(payload);
      if (!parsed.ok) {
        reply(400, {error: {message: 'The request is invalid.', code: parsed.code || 'bad_request'}});
        return null;
      }
      const session = requireSession(store, auth, parsed.conversationId);
      if (!session) {
        reply(403, {error: {message: SESSION_MESSAGE, code: 'session_unavailable'}});
        return null;
      }
      return requestAgentSupport(agent, {
        conversationId: parsed.conversationId,
        turnId: parsed.turnId,
        attemptId: parsed.attemptId,
        email: parsed.email,
        name: parsed.name,
        note: parsed.note,
        token: session.token,
      });
    })
    .then((result) => {
      if (!result || res.headersSent || res.writableEnded) {
        return;
      }
      reply(result.status, result.body);
    })
    .catch((error) => {
      if (!res.headersSent && !res.writableEnded) {
        sendBodyError(reply, error);
      }
    });
}

function handleChat({agent, store, req, res, reply, headers, auth, limits, logEvent, started, pathname}) {
  if (req.method !== 'POST') {
    discard(req);
    reply(405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}});
    return;
  }
  const slot = store.acquireChat(auth.visitorId, limits);
  if (!slot.ok) {
    discard(req);
    reply(429, {error: {message: BUSY_MESSAGE, code: 'busy'}});
    return;
  }
  readJsonBody(req, limits.maxBodyBytes)
    .then(async (payload) => {
      const conversationId = payload && payload.conversationId;
      const turnId = payload && payload.turnId;
      const message = payload && typeof payload.message === 'string' ? payload.message.trim() : '';
      if (!isPublicId(turnId)) {
        reply(400, {error: {message: 'The request is invalid.', code: 'bad_request'}});
        return;
      }
      if (!message || message.length > limits.maxQuestionChars) {
        reply(400, {
          error: {
            message: message ? `Questions are limited to ${limits.maxQuestionChars} characters.` : 'A text question is required.',
            code: 'bad_question',
          },
        });
        return;
      }
      const session = requireSession(store, auth, conversationId);
      if (!session) {
        reply(403, {error: {message: SESSION_MESSAGE, code: 'session_unavailable'}});
        return;
      }
      const modelChoice = readChatModel(payload);
      if (!modelChoice.ok) {
        reply(400, {error: {message: 'The request is invalid.', code: 'bad_model'}});
        return;
      }
      const begun = store.beginTurn(auth.visitorId, conversationId, turnId);
      if (!begun.ok) {
        reply(429, quotaBody(begun.quota));
        return;
      }
      const tracker = attachQuota(res, turnId, () => store.completeTurn(auth.visitorId, conversationId, turnId));
      let result;
      try {
        result = await pipeAgentChat({
          agent,
          token: session.token,
          payload: {conversationId, turnId, message, model: modelChoice.model},
          res,
          extraHeaders: {...(headers || {}), ...STREAM_CDN_BYPASS_HEADERS},
        });
      } finally {
        if (!tracker.settled()) {
          store.releaseTurn(auth.visitorId, conversationId, turnId);
        }
      }
      if (!result || result.aborted) {
        return;
      }
      if (!result.streamed && !res.headersSent && !res.writableEnded) {
        reply(result.status, result.body);
        return;
      }
      logEvent({
        event: result.failed ? 'agent_upstream_error' : 'agent_stream',
        status: result.status,
        path: pathname,
        ms: Date.now() - started,
      });
    })
    .catch((error) => {
      if (!res.headersSent && !res.writableEnded) {
        sendBodyError(reply, error);
      }
    })
    .finally(() => slot.release());
}

function startGateway(config, options = {}) {
  const host = options.host || config.listenHost;
  const port = options.port === undefined || options.port === null ? config.listenPort : options.port;
  assertBindableHost(host);
  if (!config.stateFile) {
    throw new Error('The gateway state file is not configured.');
  }
  const server = createGatewayServer(config);
  return new Promise((resolve, reject) => {
    const onError = (error) => {
      server.off('listening', onListening);
      reject(error);
    };
    const onListening = () => {
      server.off('error', onError);
      resolve(server);
    };
    server.once('error', onError);
    server.once('listening', onListening);
    server.listen(port, host);
  });
}

if (require.main === module) {
  let config;
  try {
    config = loadGatewayConfig();
  } catch (error) {
    console.error(error.message || 'Unable to start the gateway.');
    process.exit(1);
  }
  startGateway(config)
    .then((server) => {
      const address = server.address();
      console.log(
        JSON.stringify({
          ts: new Date().toISOString(),
          service: 'wiki-ai-gateway',
          event: 'listen',
          address: address && address.address,
          port: address && address.port,
        }),
      );
    })
    .catch((error) => {
      console.error(error.message || 'Unable to listen.');
      process.exit(1);
    });
}

module.exports = {
  VISITOR_HEADER,
  AGENT_ROUTES,
  assertBindableHost,
  loadGatewayConfig,
  createGatewayServer,
  startGateway,
};
