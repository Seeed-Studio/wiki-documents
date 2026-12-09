'use strict';

const http = require('http');
const https = require('https');
const {StringDecoder} = require('string_decoder');

const {createPublicEventStream, BUSY_MESSAGE, SESSION_MESSAGE, PUBLIC_STREAM_ERROR} = require('./agentMock.cjs');

const PUBLIC_ID = /^[A-Za-z0-9_-]{1,80}$/;
const PRIVATE_ROUTE = /(^|\/)(trace|history|preview|operator)(\/|$)/i;
const WRITE_DISABLED_CODE = 'agent_write_disabled';
const JSON_TIMEOUT_MS = 30000;
const CHAT_TIMEOUT_MS = 120000;
const CHAT_MODELS = new Set(['default', 'flash', 'pro']);
// The support summary may use three model attempts of up to 8 seconds, and Zoho still creates the ticket after that.
const SUPPORT_TIMEOUT_MS = 90000;
const MAX_EVENT_BYTES = 256 * 1024;

function isPublicId(value) {
  return typeof value === 'string' && PUBLIC_ID.test(value);
}

function containsSecret(text, secrets) {
  if (typeof text !== 'string' || !Array.isArray(secrets)) {
    return false;
  }
  return secrets.some((secret) => typeof secret === 'string' && secret.length > 0 && text.includes(secret));
}

function envFlag(value) {
  if (typeof value !== 'string') {
    return null;
  }
  const text = value.trim().toLowerCase();
  if (text === '1' || text === 'true' || text === 'real') {
    return true;
  }
  if (text === '0' || text === 'false' || text === 'mock') {
    return false;
  }
  return null;
}

function firstText(primary, fallback) {
  if (typeof primary === 'string' && primary.trim()) {
    return primary.trim();
  }
  if (typeof fallback === 'string' && fallback.trim()) {
    return fallback.trim();
  }
  return '';
}

function mockIntegration() {
  return {upstream: 'mock', feedbackWrite: true, supportWrite: true};
}

function realIntegration(agent) {
  return {
    upstream: 'real',
    feedbackWrite: Boolean(agent && agent.feedbackWrite),
    supportWrite: Boolean(agent && agent.supportWrite),
  };
}

function notConfiguredBody() {
  return {
    error: {
      message:
        'The real Wiki Agent upstream is enabled, but the API URL or API key is missing. Mock answers are not used.',
      code: 'agent_upstream_not_configured',
    },
  };
}

function unreachableBody() {
  return {
    error: {
      message: 'The real Wiki Agent upstream could not be reached. Mock answers are not used.',
      code: 'agent_upstream_unreachable',
    },
  };
}

function timeoutBody() {
  return {
    error: {
      message: 'The real Wiki Agent upstream timed out. Mock answers are not used.',
      code: 'agent_upstream_timeout',
    },
  };
}

function unexpectedBody() {
  return {
    error: {
      message: 'The real Wiki Agent upstream returned an unexpected response. Mock answers are not used.',
      code: 'agent_upstream_unexpected',
    },
  };
}

function writeDisabledBody(kind) {
  const message =
    kind === 'support'
      ? 'Support tickets are not created during this real Wiki Agent integration. Nothing was submitted.'
      : 'Likes and dislikes are not sent during this real Wiki Agent integration. Nothing was saved.';
  return {error: {message, code: WRITE_DISABLED_CODE}};
}

const SUPPORT_EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$/;

function disabledAgent(reason) {
  return {
    mode: 'mock',
    enabled: false,
    ready: false,
    upstreamUrl: '',
    apiKey: '',
    feedbackWrite: false,
    supportWrite: false,
    reason: reason || '',
  };
}

function feedbackWriteRequested(section, env) {
  const flag = envFlag(env.WIKI_AI_AGENT_FEEDBACK_ENABLED);
  if (flag !== null) {
    return flag;
  }
  return section.feedbackEnabled === true;
}

function supportWriteRequested(section, env) {
  const flag = envFlag(env.WIKI_AI_AGENT_SUPPORT_ENABLED);
  if (flag !== null) {
    return flag;
  }
  return section.supportEnabled === true;
}

function isSupportEmail(value) {
  if (typeof value !== 'string') {
    return false;
  }
  const email = value.trim();
  if (email.length < 6 || email.length > 254 || email.includes('..')) {
    return false;
  }
  const at = email.indexOf('@');
  if (at <= 0 || at !== email.lastIndexOf('@') || email.slice(0, at).length > 64) {
    return false;
  }
  return SUPPORT_EMAIL.test(email);
}

function optionalSupportText(value, max, code) {
  if (value == null || value === '') {
    return {ok: true, text: ''};
  }
  if (typeof value !== 'string') {
    return {ok: false, code};
  }
  const text = value.trim();
  if (text.length > max) {
    return {ok: false, code};
  }
  return {ok: true, text};
}

function normalizeSupportRequest(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return {ok: false, code: 'bad_request'};
  }
  if (!isPublicId(payload.conversationId) || !isPublicId(payload.turnId) || !isPublicId(payload.attemptId)) {
    return {ok: false, code: 'bad_request'};
  }
  if (!isSupportEmail(payload.email)) {
    return {ok: false, code: 'bad_email'};
  }
  const name = optionalSupportText(payload.name, 100, 'bad_name');
  if (!name.ok) {
    return {ok: false, code: name.code};
  }
  const note = optionalSupportText(payload.note, 2000, 'bad_note');
  if (!note.ok) {
    return {ok: false, code: note.code};
  }
  return {
    ok: true,
    conversationId: payload.conversationId,
    turnId: payload.turnId,
    attemptId: payload.attemptId,
    email: payload.email.trim(),
    name: name.text,
    note: note.text,
  };
}

function resolveAgentUpstream(parsed, env = {}, options = {}) {
  const source = parsed && typeof parsed === 'object' ? parsed : {};
  const section = source.agent && typeof source.agent === 'object' && !Array.isArray(source.agent) ? source.agent : {};
  const flag = envFlag(env.WIKI_AI_AGENT_ENABLED);
  const enabled = flag === null ? section.enabled === true : flag;
  if (!enabled) {
    return disabledAgent('');
  }
  const urlText = firstText(env.WIKI_AI_AGENT_UPSTREAM_URL, section.upstreamUrl);
  const fileKey = options.allowFileSecrets === true && typeof section.apiKey === 'string' ? section.apiKey.trim() : '';
  const apiKey = firstText(env.WIKI_AI_AGENT_API_KEY, fileKey);
  const feedbackWrite = feedbackWriteRequested(section, env);
  const supportWrite = supportWriteRequested(section, env);
  const base = {
    mode: 'real',
    enabled: true,
    ready: false,
    upstreamUrl: '',
    apiKey: '',
    feedbackWrite,
    supportWrite,
    reason: 'incomplete',
  };
  if (!urlText || !apiKey) {
    return base;
  }
  let url;
  try {
    url = new URL(urlText);
  } catch {
    return {...base, reason: 'invalid_url'};
  }
  if ((url.protocol !== 'http:' && url.protocol !== 'https:') || url.username || url.password) {
    return {...base, reason: 'invalid_url'};
  }
  if (PRIVATE_ROUTE.test(url.pathname)) {
    return {...base, reason: 'private_route'};
  }
  url.hash = '';
  url.search = '';
  return {
    mode: 'real',
    enabled: true,
    ready: true,
    upstreamUrl: url.toString().replace(/\/$/, ''),
    apiKey,
    feedbackWrite,
    supportWrite,
    reason: '',
  };
}

function agentEndpoint(base, suffix) {
  const url = new URL(base);
  const prefix = url.pathname.replace(/\/+$/, '');
  const path = suffix.startsWith('/') ? suffix : `/${suffix}`;
  if (PRIVATE_ROUTE.test(path)) {
    throw new Error('The Wiki Agent proxy does not call private upstream routes.');
  }
  url.pathname = `${prefix}${path}`;
  url.search = '';
  url.hash = '';
  url.username = '';
  url.password = '';
  return url;
}

function headerValue(headers, name) {
  const value = headers && headers[name];
  const text = Array.isArray(value) ? value[0] : value;
  return typeof text === 'string' ? text.trim() : '';
}

function mapUpstreamFailure(status, raw, secrets) {
  if (status === 401) {
    return {
      status: 401,
      body: {error: {message: 'The real Wiki Agent upstream rejected the API key.', code: 'auth_failed'}},
    };
  }
  if (status === 403 || status === 404) {
    return {status, body: {error: {message: SESSION_MESSAGE, code: 'session_unavailable'}}};
  }
  if (status === 429) {
    return {status: 429, body: {error: {message: BUSY_MESSAGE, code: 'http_429'}}};
  }
  if (status === 400) {
    return {status: 400, body: {error: {message: 'The request was rejected by the Wiki Agent.', code: 'bad_request'}}};
  }
  if (containsSecret(raw, secrets)) {
    return {status: 502, body: unexpectedBody()};
  }
  if (status >= 500) {
    return {
      status: 502,
      body: {
        error: {
          message: 'The real Wiki Agent upstream returned an error. Mock answers are not used.',
          code: 'agent_upstream_error',
        },
      },
    };
  }
  return {status: 502, body: unexpectedBody()};
}

function httpRequest({url, method, headers, body, timeout}) {
  return new Promise((resolve, reject) => {
    const transport = url.protocol === 'https:' ? https : http;
    const req = transport.request(
      {
        protocol: url.protocol,
        hostname: url.hostname,
        port: url.port || (url.protocol === 'https:' ? 443 : 80),
        path: `${url.pathname}${url.search}`,
        method,
        headers,
        timeout,
      },
      (res) => {
        const chunks = [];
        let size = 0;
        res.on('data', (chunk) => {
          size += chunk.length;
          if (size <= 65536) {
            chunks.push(chunk);
          } else {
            res.destroy();
          }
        });
        res.on('end', () => {
          resolve({
            status: res.statusCode || 0,
            headers: res.headers,
            raw: Buffer.concat(chunks).toString('utf8'),
          });
        });
        res.on('error', reject);
      },
    );
    req.on('timeout', () => {
      req.destroy(Object.assign(new Error('timeout'), {code: 'timeout'}));
    });
    req.on('error', reject);
    req.end(body || undefined);
  });
}

function parseSession(response, secrets) {
  if (response.status !== 201) {
    return {ok: false, ...mapUpstreamFailure(response.status, response.raw, secrets)};
  }
  if (containsSecret(response.raw, secrets)) {
    return {ok: false, status: 502, body: unexpectedBody()};
  }
  let payload = null;
  try {
    payload = JSON.parse(response.raw || '');
  } catch {
    payload = null;
  }
  const headerToken = headerValue(response.headers, 'x-wiki-conversation-token');
  const bodyToken =
    payload && typeof payload.conversationToken === 'string' ? payload.conversationToken.trim() : '';
  const token = bodyToken || headerToken;
  const conversationId = payload && payload.conversationId;
  if (!isPublicId(conversationId) || !token) {
    return {ok: false, status: 502, body: unexpectedBody()};
  }
  return {
    ok: true,
    conversationId,
    token,
    expiresAt: payload && typeof payload.expiresAt === 'string' ? payload.expiresAt.slice(0, 80) : '',
  };
}

function requestAgentSession(agent) {
  const endpoint = agentEndpoint(agent.upstreamUrl, '/api/v1/sessions');
  return httpRequest({
    url: endpoint,
    method: 'POST',
    headers: {
      Authorization: `Bearer ${agent.apiKey}`,
      Accept: 'application/json',
      'Content-Length': '0',
    },
    timeout: JSON_TIMEOUT_MS,
  })
    .then((response) => parseSession(response, [agent.apiKey]))
    .catch((error) => {
      if (error && error.code === 'timeout') {
        return {ok: false, status: 504, body: timeoutBody()};
      }
      return {ok: false, status: 502, body: unreachableBody()};
    });
}

function supportLabel(value, max) {
  if (typeof value !== 'string' || !value || value.includes('@')) {
    return '';
  }
  return value.slice(0, max);
}

function supportMode(value) {
  if (typeof value !== 'string') {
    return '';
  }
  const mode = value.trim();
  if (!mode || mode.length > 32 || /[^A-Za-z0-9_-]/.test(mode)) {
    return '';
  }
  return mode;
}

function publicSupport(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return null;
  }
  if (!['created', 'submitting', 'retryable', 'needs_review'].includes(value.status)) {
    return null;
  }
  const ticketId = supportLabel(value.ticketId, 80);
  const ticketNumber = supportLabel(value.ticketNumber, 40);
  const support = {
    reference: supportLabel(value.reference, 80),
    status: value.status,
    ticketId: ticketId || null,
    ticketNumber: ticketNumber || null,
  };
  const mode = supportMode(value.mode);
  if (mode) {
    support.mode = mode;
  }
  if (typeof value.reason === 'string' && value.reason && value.reason.length <= 80 && !value.reason.includes('@')) {
    support.reason = value.reason;
  }
  return support;
}

function publicAnswerActions(payload, secrets) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return null;
  }
  const body = {
    rating: payload.rating === 'like' || payload.rating === 'dislike' ? payload.rating : null,
    support: publicSupport(payload.support),
    supportAvailable: payload.supportAvailable === true,
    feedbackAvailable: payload.feedbackAvailable === true,
  };
  if (containsSecret(JSON.stringify(body), secrets)) {
    return {
      rating: null,
      support: null,
      supportAvailable: body.supportAvailable,
      feedbackAvailable: body.feedbackAvailable,
    };
  }
  return body;
}

function requestAnswerActions(agent, {conversationId, turnId, attemptId, token}) {
  const endpoint = agentEndpoint(agent.upstreamUrl, '/api/v1/answer-actions');
  endpoint.searchParams.set('conversationId', conversationId);
  endpoint.searchParams.set('turnId', turnId);
  endpoint.searchParams.set('attemptId', attemptId);
  const secrets = [agent.apiKey, token];
  return httpRequest({
    url: endpoint,
    method: 'GET',
    headers: {
      Authorization: `Bearer ${agent.apiKey}`,
      'X-Wiki-Conversation-Token': token,
      Accept: 'application/json',
    },
    timeout: JSON_TIMEOUT_MS,
  })
    .then((response) => {
      if (response.status !== 200) {
        return mapUpstreamFailure(response.status, response.raw, secrets);
      }
      let payload = null;
      try {
        payload = JSON.parse(response.raw || '');
      } catch {
        payload = null;
      }
      const body = publicAnswerActions(payload, secrets);
      if (!body) {
        return {status: 502, body: unexpectedBody()};
      }
      return {status: 200, body};
    })
    .catch((error) => {
      if (error && error.code === 'timeout') {
        return {status: 504, body: timeoutBody()};
      }
      return {status: 502, body: unreachableBody()};
    });
}

function requestAgentFeedback(agent, {conversationId, turnId, attemptId, rating, token}) {
  const endpoint = agentEndpoint(agent.upstreamUrl, '/api/v1/feedback');
  const body = JSON.stringify({conversationId, turnId, attemptId, rating});
  const secrets = [agent.apiKey, token];
  return httpRequest({
    url: endpoint,
    method: 'POST',
    headers: {
      Authorization: `Bearer ${agent.apiKey}`,
      'X-Wiki-Conversation-Token': token,
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(body),
    },
    body,
    timeout: JSON_TIMEOUT_MS,
  })
    .then((response) => {
      if (response.status !== 200) {
        return mapUpstreamFailure(response.status, response.raw, secrets);
      }
      let payload = null;
      try {
        payload = JSON.parse(response.raw || '');
      } catch {
        payload = null;
      }
      const next = payload && (payload.rating === 'like' || payload.rating === 'dislike') ? payload.rating : '';
      if (!next) {
        return {status: 502, body: unexpectedBody()};
      }
      return {status: 200, body: {rating: next}};
    })
    .catch((error) => {
      if (error && error.code === 'timeout') {
        return {status: 504, body: timeoutBody()};
      }
      return {status: 502, body: unreachableBody()};
    });
}

function supportUpstreamResult(status, payload, secrets) {
  const source = payload && typeof payload === 'object' && !Array.isArray(payload) ? payload : {};
  const nested = source.receipt && typeof source.receipt === 'object' && !Array.isArray(source.receipt) ? source.receipt : source;
  const reason = typeof source.reason === 'string' ? source.reason : typeof nested.reason === 'string' ? nested.reason : '';
  const receipt = publicSupport(nested);
  if (receipt && containsSecret(JSON.stringify(receipt), secrets)) {
    return {status: 502, body: unexpectedBody()};
  }
  if (reason === 'summary_unavailable') {
    return {status: 503, body: {...(receipt || {}), reason: 'summary_unavailable'}};
  }
  if (status === 409) {
    return {
      status: 409,
      body: {error: {message: 'This answer already has a support request.', code: 'support_conflict'}},
    };
  }
  if (receipt && (status === 200 || status === 202 || status === 503 || status >= 500)) {
    return {status, body: receipt};
  }
  if (status === 202) {
    return {status: 202, body: {reference: '', status: 'submitting', ticketId: null, ticketNumber: null}};
  }
  return mapUpstreamFailure(status, '', secrets);
}

function requestAgentSupport(agent, {conversationId, turnId, attemptId, email, name, note, token, timeout}) {
  const outbound = {conversationId, turnId, attemptId, email};
  if (name) {
    outbound.name = name;
  }
  if (note) {
    outbound.note = note;
  }
  const body = JSON.stringify(outbound);
  const secrets = [agent.apiKey, token, email, name, note].filter((value) => typeof value === 'string' && value);
  const endpoint = agentEndpoint(agent.upstreamUrl, '/api/v1/support-tickets');
  return httpRequest({
    url: endpoint,
    method: 'POST',
    headers: {
      Authorization: `Bearer ${agent.apiKey}`,
      'X-Wiki-Conversation-Token': token,
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(body),
    },
    body,
    timeout: timeout || SUPPORT_TIMEOUT_MS,
  })
    .then((response) => {
      let payload = null;
      try {
        payload = JSON.parse(response.raw || '');
      } catch {
        payload = null;
      }
      return supportUpstreamResult(response.status, payload, secrets);
    })
    .catch((error) => {
      if (error && error.code === 'timeout') {
        return {status: 504, body: timeoutBody()};
      }
      return {status: 502, body: unreachableBody()};
    });
}

function createNdjsonForwarder({onLine, secrets}) {
  const decoder = new StringDecoder('utf8');
  let pending = '';
  let terminal = false;
  const publish = createPublicEventStream();
  const emit = (raw) => {
    if (terminal) {
      return;
    }
    const trimmed = String(raw).replace(/\r$/, '').trim();
    if (!trimmed) {
      return;
    }
    let payload;
    try {
      payload = JSON.parse(trimmed);
    } catch {
      return;
    }
    const event = publish(payload);
    if (!event) {
      return;
    }
    let line = JSON.stringify(event);
    if (containsSecret(line, secrets)) {
      line = JSON.stringify({type: 'error', message: 'The response did not finish.'});
      terminal = true;
    } else if (event.type === 'result' || event.type === 'error') {
      terminal = true;
    }
    onLine(line);
  };
  return {
    push(chunk) {
      pending += decoder.write(chunk);
      const parts = pending.split('\n');
      pending = parts.pop() || '';
      if (Buffer.byteLength(pending) > MAX_EVENT_BYTES) {
        pending = '';
        throw Object.assign(new Error('event_too_large'), {code: 'event_too_large'});
      }
      for (const part of parts) {
        emit(part);
      }
    },
    end() {
      pending += decoder.end();
      if (pending) {
        emit(pending);
      }
      pending = '';
    },
  };
}

function readChatModel(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload) || !Object.prototype.hasOwnProperty.call(payload, 'model')) {
    return {ok: true, model: undefined};
  }
  if (!CHAT_MODELS.has(payload.model)) {
    return {ok: false};
  }
  return {ok: true, model: payload.model};
}

function chatRequestBody(payload) {
  const body = {
    conversationId: payload.conversationId,
    turnId: payload.turnId,
    message: payload.message,
  };
  if (CHAT_MODELS.has(payload.model)) {
    body.model = payload.model;
  }
  return body;
}

/** Ends a stream the gateway already opened with one public error event. */
function endWithError(res, message) {
  if (!res.writableEnded) {
    res.write(`${JSON.stringify({type: 'error', message: message || PUBLIC_STREAM_ERROR})}\n`);
    res.end();
  }
}

/**
 * Streams one chat from `upstreamUrl` (a worker; the agent's URL by default). The response may already be open when
 * the chat waited in the queue; then upstream failures end it with an error event. `unreachable` means the worker
 * never answered and nothing reached the visitor, so the caller may try another worker.
 */
function pipeAgentChat({agent, token, payload, res, extraHeaders, upstreamUrl, tier = 0}) {
  const endpoint = agentEndpoint(upstreamUrl || agent.upstreamUrl, '/api/v1/chat');
  const body = JSON.stringify(chatRequestBody(payload));
  const secrets = [agent.apiKey, token].filter(Boolean);
  const transport = endpoint.protocol === 'https:' ? https : http;
  return new Promise((resolve) => {
    let done = false;
    let clientClosed = false;
    let timedOut = false;
    let responded = false;
    const finish = (result) => {
      if (done) {
        return;
      }
      done = true;
      resolve(result);
    };
    const req = transport.request(
      {
        protocol: endpoint.protocol,
        hostname: endpoint.hostname,
        port: endpoint.port || (endpoint.protocol === 'https:' ? 443 : 80),
        path: `${endpoint.pathname}${endpoint.search}`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/x-ndjson',
          Authorization: `Bearer ${agent.apiKey}`,
          'X-Wiki-Conversation-Token': token,
          'Content-Length': Buffer.byteLength(body),
          ...(tier ? {'X-Wiki-Load-Tier': String(tier)} : {}),
        },
        timeout: CHAT_TIMEOUT_MS,
      },
      (upstream) => {
        responded = true;
        const status = upstream.statusCode || 502;
        const contentType = String(upstream.headers['content-type'] || '');
        if (clientClosed) {
          upstream.destroy();
          finish({streamed: false, aborted: true, status});
          return;
        }
        if (status !== 200 || !contentType.includes('application/x-ndjson')) {
          const chunks = [];
          let size = 0;
          upstream.on('data', (chunk) => {
            size += chunk.length;
            if (size <= 65536) {
              chunks.push(chunk);
            } else {
              upstream.destroy();
            }
          });
          upstream.on('end', () => {
            const raw = Buffer.concat(chunks).toString('utf8');
            const mapped = mapUpstreamFailure(status, raw, secrets);
            if (res.headersSent) {
              endWithError(res, mapped.body.error.message);
              finish({streamed: true, status: mapped.status, failed: true, upstreamStatus: status});
              return;
            }
            finish({streamed: false, status: mapped.status, body: mapped.body, upstreamStatus: status});
          });
          upstream.on('error', () => {
            if (res.headersSent) {
              endWithError(res);
              finish({streamed: true, status: 502, failed: true});
              return;
            }
            finish({streamed: false, status: 502, body: unreachableBody()});
          });
          return;
        }
        if (res.writableEnded) {
          upstream.destroy();
          finish({streamed: true, status: 200, aborted: true});
          return;
        }
        if (!res.headersSent) {
          res.writeHead(200, {
            'Content-Type': 'application/x-ndjson; charset=utf-8',
            ...(extraHeaders || {}),
            'Cache-Control': 'private, no-store, no-cache, no-transform',
            'X-Accel-Buffering': 'no',
          });
          if (typeof res.flushHeaders === 'function') {
            res.flushHeaders();
          }
        }
        if (res.socket && typeof res.socket.setNoDelay === 'function') {
          res.socket.setNoDelay(true);
        }
        let failed = false;
        const forwarder = createNdjsonForwarder({
          secrets,
          onLine(line) {
            if (clientClosed || res.writableEnded) {
              return;
            }
            const ok = res.write(`${line}\n`);
            if (!ok) {
              upstream.pause();
              res.once('drain', () => upstream.resume());
            }
          },
        });
        upstream.on('data', (chunk) => {
          if (failed || clientClosed) {
            return;
          }
          try {
            forwarder.push(chunk);
          } catch {
            failed = true;
            upstream.destroy();
            if (!res.writableEnded) {
              res.end();
            }
            finish({streamed: true, status: 200, failed: true});
          }
        });
        upstream.on('end', () => {
          if (!failed) {
            try {
              forwarder.end();
            } catch {
              failed = true;
            }
          }
          if (!res.writableEnded) {
            res.end();
          }
          finish({streamed: true, status: 200, failed});
        });
        upstream.on('error', () => {
          if (!res.writableEnded) {
            res.end();
          }
          finish({streamed: true, status: 502, failed: true});
        });
      },
    );
    res.on('close', () => {
      if (!res.writableFinished) {
        clientClosed = true;
        req.destroy();
      }
    });
    req.on('timeout', () => {
      timedOut = true;
      const headersSent = res.headersSent;
      req.destroy();
      if (!headersSent && !res.writableEnded && !clientClosed) {
        finish({streamed: false, status: 504, body: timeoutBody()});
        return;
      }
      endWithError(res);
      finish({streamed: Boolean(headersSent), status: 504, failed: true, aborted: clientClosed});
    });
    req.on('error', () => {
      if (timedOut) {
        return;
      }
      if (clientClosed || res.destroyed || res.writableEnded) {
        finish({streamed: false, aborted: true, status: 499});
        return;
      }
      if (!responded) {
        finish({streamed: false, status: 502, body: unreachableBody(), unreachable: true});
        return;
      }
      if (res.headersSent) {
        endWithError(res);
        finish({streamed: true, status: 502, failed: true});
        return;
      }
      finish({streamed: false, status: 502, body: unreachableBody()});
    });
    req.end(body);
  });
}

module.exports = {
  WRITE_DISABLED_CODE,
  JSON_TIMEOUT_MS,
  SUPPORT_TIMEOUT_MS,
  containsSecret,
  resolveAgentUpstream,
  agentEndpoint,
  mockIntegration,
  realIntegration,
  notConfiguredBody,
  writeDisabledBody,
  requestAgentSession,
  requestAnswerActions,
  requestAgentFeedback,
  requestAgentSupport,
  normalizeSupportRequest,
  createNdjsonForwarder,
  endWithError,
  pipeAgentChat,
  readChatModel,
  isPublicId,
};
