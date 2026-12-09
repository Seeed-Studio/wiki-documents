'use strict';

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const {fileURLToPath} = require('url');

const {createAgentMock, createPublicEventStream, SESSION_MESSAGE} = require('./agentMock.cjs');
const {
  resolveAgentUpstream,
  mockIntegration,
  realIntegration,
  notConfiguredBody,
  writeDisabledBody,
  requestAgentSession,
  requestAnswerActions,
  requestAgentFeedback,
  requestAgentSupport,
  normalizeSupportRequest,
  pipeAgentChat,
  readChatModel,
  isPublicId: isAgentPublicId,
} = require('./agentUpstream.cjs');
const HOST = '127.0.0.1';
const PORT = 18765;
const MAX_BODY_BYTES = 64 * 1024;
const MAX_QUESTION_LENGTH = 512;
const UPSTREAM_TIMEOUT_MS = 60000;
const CHAT_PATH = '/api/wiki-ai/chat';
const AGENT_ROUTES = new Set([
  '/api/wiki-ai/agent/sessions',
  '/api/wiki-ai/agent/chat',
  '/api/wiki-ai/agent/feedback',
  '/api/wiki-ai/agent/answer-actions',
  '/api/wiki-ai/agent/support-tickets',
]);
const VISITOR_COOKIE = 'wiki_ai_visitor';
const REAL_AGENT_UPSTREAM_ENABLED = false;

function readJsonFile(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

function pathFromConfigArgument(value) {
  if (value instanceof URL) {
    return fileURLToPath(value);
  }
  return path.resolve(String(value));
}

function samePath(left, right) {
  const a = path.resolve(left);
  const b = path.resolve(right);
  if (process.platform === 'win32') {
    return a.toLowerCase() === b.toLowerCase();
  }
  return a === b;
}

function loadConfig(explicitPath, env = process.env) {
  const requested =
    explicitPath ||
    env.WIKI_AI_PROXY_CONFIG ||
    path.join(__dirname, 'proxy.config.local.json');
  let configPath = requested;
  let parsed;
  try {
    parsed = readJsonFile(configPath);
  } catch (error) {
    if (explicitPath || env.WIKI_AI_PROXY_CONFIG) {
      throw new Error('Unable to read the proxy config file.');
    }
    configPath = path.join(__dirname, 'proxy.config.example.json');
    parsed = readJsonFile(configPath);
  }

  let upstream;
  try {
    upstream = new URL(parsed.upstreamUrl);
  } catch {
    throw new Error('upstreamUrl is invalid.');
  }
  if (upstream.protocol !== 'http:' && upstream.protocol !== 'https:') {
    throw new Error('upstreamUrl must use http or https.');
  }
  const allowedOrigins = Array.isArray(parsed.allowedOrigins)
    ? parsed.allowedOrigins.filter((origin) => typeof origin === 'string' && origin !== '*')
    : [];
  const examplePath = path.join(__dirname, 'proxy.config.example.json');
  const agent = resolveAgentUpstream(parsed, env, {
    allowFileSecrets: !samePath(pathFromConfigArgument(configPath), examplePath),
  });
  return {
    upstreamUrl: upstream.toString(),
    model: typeof parsed.model === 'string' && parsed.model.trim() ? parsed.model.trim() : 'example-search',
    apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey.trim() : '',
    allowedOrigins,
    realAgentUpstreamEnabled: agent.enabled === true,
    agent,
    redactedSecrets: [],
  };
}

function sendJson(res, status, payload, extraHeaders) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
    ...(extraHeaders || {}),
  });
  res.end(body);
}

function agentCorsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    Vary: 'Origin',
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept, X-Wiki-AI-Features',
    'Access-Control-Max-Age': '600',
  };
}

function readCookie(req, name) {
  const header = req.headers.cookie || '';
  for (const part of String(header).split(';')) {
    const text = part.trim();
    const eq = text.indexOf('=');
    if (eq === -1) {
      continue;
    }
    if (text.slice(0, eq) === name) {
      return text.slice(eq + 1);
    }
  }
  return '';
}

function visitorCookie(id) {
  return `${VISITOR_COOKIE}=${id}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000`;
}

function newVisitorId() {
  return `vis_${crypto.randomBytes(16).toString('hex')}`;
}

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    Vary: 'Origin',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Access-Control-Max-Age': '600',
  };
}

function isAllowedOrigin(config, origin) {
  return typeof origin === 'string' && config.allowedOrigins.includes(origin);
}

function secretValues(config) {
  const values = [];
  if (config && config.apiKey) {
    values.push(config.apiKey);
  }
  if (config && config.agent && config.agent.apiKey) {
    values.push(config.agent.apiKey);
  }
  if (config && Array.isArray(config.redactedSecrets)) {
    values.push(...config.redactedSecrets);
  }
  return values.filter((value) => typeof value === 'string' && value.length > 0);
}

function rememberSecret(config, secret) {
  if (!config || typeof secret !== 'string' || !secret) {
    return;
  }
  if (!Array.isArray(config.redactedSecrets)) {
    config.redactedSecrets = [];
  }
  if (!config.redactedSecrets.includes(secret)) {
    config.redactedSecrets.push(secret);
  }
}

function logEvent(config, event) {
  const line = JSON.stringify({
    ts: new Date().toISOString(),
    service: 'wiki-ai-poc-proxy',
    ...event,
  });
  if (secretValues(config).some((secret) => line.includes(secret))) {
    console.log(
      JSON.stringify({
        ts: new Date().toISOString(),
        service: 'wiki-ai-poc-proxy',
        event: 'log_redacted',
      }),
    );
    return;
  }
  console.log(line);
}

function readLimitedBody(req) {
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
      if (size > MAX_BODY_BYTES) {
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

function lastUserContent(messages) {
  if (!Array.isArray(messages)) {
    return null;
  }
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (!message || message.role !== 'user') {
      continue;
    }
    if (typeof message.content !== 'string') {
      return {invalid: true};
    }
    return {content: message.content};
  }
  return null;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function handleAgentRequest({config, agentMock, tokenStore, sessionKey, req, res, pathname, origin, started, requestUrl}) {
  const originAllowed = isAllowedOrigin(config, origin);
  const headers = originAllowed ? agentCorsHeaders(origin) : undefined;
  if (!originAllowed) {
    sendJson(res, 403, {error: {message: 'Origin is not allowed.', code: 'bad_origin'}});
    logEvent(config, {event: 'reject', status: 403, path: pathname, ms: Date.now() - started});
    return;
  }
  if (req.method === 'OPTIONS') {
    res.writeHead(204, headers);
    res.end();
    logEvent(config, {event: 'preflight', status: 204, path: pathname, ms: Date.now() - started});
    return;
  }

  const existingVisitor = readCookie(req, VISITOR_COOKIE);
  const visitorId = /^vis_[0-9a-f]{32}$/.test(existingVisitor) ? existingVisitor : newVisitorId();
  const cookieHeader = existingVisitor === visitorId ? undefined : {'Set-Cookie': visitorCookie(visitorId)};
  const reply = (status, payload) => {
    sendJson(res, status, payload, {...(headers || {}), ...(cookieHeader || {})});
    logEvent(config, {event: 'agent', status, path: pathname, ms: Date.now() - started});
  };

  if (config.agent && config.agent.mode === 'real') {
    handleRealAgentRequest({
      config,
      tokenStore,
      sessionKey,
      req,
      res,
      pathname,
      visitorId,
      reply,
      headers,
      cookieHeader,
      started,
      requestUrl,
    });
    return;
  }

  if (pathname === '/api/wiki-ai/agent/sessions') {
    if (req.method !== 'POST') {
      reply(405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}});
      return;
    }
    const session = agentMock.createSession(visitorId);
    tokenStore.set(sessionKey(visitorId, session.conversationId), session.token);
    reply(201, {
      conversationId: session.conversationId,
      expiresAt: session.expiresAt,
      integration: mockIntegration(),
    });
    return;
  }

  const requireToken = (conversationId) => {
    const token = tokenStore.get(sessionKey(visitorId, conversationId));
    if (!token) {
      reply(403, {error: {message: SESSION_MESSAGE, code: 'session_unavailable'}});
      return '';
    }
    return token;
  };

  if (pathname === '/api/wiki-ai/agent/answer-actions') {
    if (req.method !== 'GET') {
      reply(405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}});
      return;
    }
    const conversationId = requestUrl.searchParams.get('conversationId') || '';
    const turnId = requestUrl.searchParams.get('turnId') || '';
    const attemptId = requestUrl.searchParams.get('attemptId') || '';
    const token = requireToken(conversationId);
    if (!token) {
      return;
    }
    const result = agentMock.answerActions({visitorId, token, conversationId, turnId, attemptId});
    reply(result.status, result.body);
    return;
  }

  if (req.method !== 'POST') {
    reply(405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}});
    return;
  }

  readLimitedBody(req)
    .then(async (body) => {
      let payload;
      try {
        payload = JSON.parse(body.toString('utf8') || '{}');
      } catch {
        reply(400, {error: {message: 'Request body must be JSON.', code: 'bad_json'}});
        return;
      }
      const conversationId = payload.conversationId;
      const token = requireToken(conversationId);
      if (!token) {
        return;
      }
      if (pathname === '/api/wiki-ai/agent/feedback') {
        const result = agentMock.feedback({
          visitorId,
          token,
          conversationId,
          turnId: payload.turnId,
          attemptId: payload.attemptId,
          rating: payload.rating,
        });
        reply(result.status, result.body);
        return;
      }
      if (pathname === '/api/wiki-ai/agent/support-tickets') {
        const result = agentMock.supportTicket({
          visitorId,
          token,
          conversationId,
          turnId: payload.turnId,
          attemptId: payload.attemptId,
          email: payload.email,
          name: payload.name,
          note: payload.note,
        });
        reply(result.status, result.body);
        return;
      }
      const modelChoice = readChatModel(payload);
      if (!modelChoice.ok) {
        reply(400, {error: {message: 'The request is invalid.', code: 'bad_model'}});
        return;
      }
      const opened = agentMock.openChat({
        visitorId,
        token,
        conversationId,
        turnId: payload.turnId,
        message: payload.message,
        model: modelChoice.model,
      });
      if (opened.status !== 200) {
        reply(opened.status, opened.body);
        return;
      }
      res.writeHead(200, {
        'Content-Type': 'application/x-ndjson; charset=utf-8',
        ...(headers || {}),
        ...(cookieHeader || {}),
        'Cache-Control': 'private, no-store, no-cache, no-transform',
        'X-Accel-Buffering': 'no',
      });
      if (typeof res.flushHeaders === 'function') {
        res.flushHeaders();
      }
      let closed = false;
      res.on('close', () => {
        if (!res.writableFinished) {
          closed = true;
        }
      });
      const publish = createPublicEventStream();
      for (const raw of opened.events) {
        const event = publish(raw);
        if (event && !closed && !res.writableEnded) {
          res.write(`${JSON.stringify(event)}\n`);
        }
        if (agentMock.state.paceMs > 0) {
          await delay(agentMock.state.paceMs);
        }
      }
      opened.finish?.();
      if (!closed && !res.writableEnded) {
        res.end();
      }
      logEvent(config, {event: 'agent_stream', status: 200, path: pathname, ms: Date.now() - started});
    })
    .catch((error) => {
      if (!res.headersSent && !res.writableEnded) {
        const status = error.status || 400;
        reply(status, {
          error: {
            message: status === 413 ? 'Request body is too large.' : 'The request body could not be read.',
            code: error.code || 'bad_request',
          },
        });
      }
    });
}

function handleRealAgentRequest({
  config,
  tokenStore,
  sessionKey,
  req,
  res,
  pathname,
  visitorId,
  reply,
  headers,
  cookieHeader,
  started,
  requestUrl,
}) {
  const agent = config.agent;
  const feedbackRoute = pathname === '/api/wiki-ai/agent/feedback';
  const supportRoute = pathname === '/api/wiki-ai/agent/support-tickets';
  if (feedbackRoute || supportRoute) {
    if (req.method !== 'POST') {
      reply(405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}});
      return;
    }
  }
  if ((supportRoute && agent.supportWrite !== true) || (feedbackRoute && agent.feedbackWrite !== true)) {
    req.resume();
    reply(403, writeDisabledBody(supportRoute ? 'support' : 'feedback'));
    logEvent(config, {event: 'agent_write_blocked', status: 403, path: pathname, ms: Date.now() - started});
    return;
  }
  if (!agent.ready) {
    if (req.method !== 'GET' && req.method !== 'POST') {
      reply(405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}});
      return;
    }
    req.resume();
    reply(503, notConfiguredBody());
    return;
  }

  const requireToken = (conversationId) => {
    const token = tokenStore.get(sessionKey(visitorId, conversationId));
    if (!token) {
      reply(403, {error: {message: SESSION_MESSAGE, code: 'session_unavailable'}});
      return '';
    }
    return token;
  };

  if (pathname === '/api/wiki-ai/agent/feedback') {
    readLimitedBody(req)
      .then((body) => {
        let payload;
        try {
          payload = JSON.parse(body.toString('utf8') || '{}');
        } catch {
          reply(400, {error: {message: 'Request body must be JSON.', code: 'bad_json'}});
          return null;
        }
        const conversationId = payload && payload.conversationId;
        const turnId = payload && payload.turnId;
        const attemptId = payload && payload.attemptId;
        const rating = payload && payload.rating;
        if (!isAgentPublicId(conversationId) || !isAgentPublicId(turnId) || !isAgentPublicId(attemptId)) {
          reply(400, {error: {message: 'The request is invalid.', code: 'bad_request'}});
          return null;
        }
        if (rating !== 'like' && rating !== 'dislike') {
          reply(400, {error: {message: 'The rating is invalid.', code: 'bad_rating'}});
          return null;
        }
        const token = requireToken(conversationId);
        if (!token) {
          return null;
        }
        return requestAgentFeedback(agent, {conversationId, turnId, attemptId, rating, token});
      })
      .then((result) => {
        if (!result || res.headersSent || res.writableEnded) {
          return;
        }
        reply(result.status, result.body);
      })
      .catch((error) => {
        if (!res.headersSent && !res.writableEnded) {
          const status = error.status || 400;
          reply(status, {
            error: {
              message: status === 413 ? 'Request body is too large.' : 'The request body could not be read.',
              code: error.code || 'bad_request',
            },
          });
        }
      });
    return;
  }

  if (pathname === '/api/wiki-ai/agent/support-tickets') {
    readLimitedBody(req)
      .then((body) => {
        let payload;
        try {
          payload = JSON.parse(body.toString('utf8') || '{}');
        } catch {
          reply(400, {error: {message: 'Request body must be JSON.', code: 'bad_json'}});
          return null;
        }
        const parsed = normalizeSupportRequest(payload);
        if (!parsed.ok) {
          reply(400, {error: {message: 'The request is invalid.', code: parsed.code || 'bad_request'}});
          return null;
        }
        const token = requireToken(parsed.conversationId);
        if (!token) {
          return null;
        }
        return requestAgentSupport(agent, {
          conversationId: parsed.conversationId,
          turnId: parsed.turnId,
          attemptId: parsed.attemptId,
          email: parsed.email,
          name: parsed.name,
          note: parsed.note,
          token,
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
          const status = error.status || 400;
          reply(status, {
            error: {
              message: status === 413 ? 'Request body is too large.' : 'The request body could not be read.',
              code: error.code || 'bad_request',
            },
          });
        }
      });
    return;
  }

  if (pathname === '/api/wiki-ai/agent/sessions') {
    if (req.method !== 'POST') {
      reply(405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}});
      return;
    }
    req.resume();
    requestAgentSession(agent)
      .then((result) => {
        if (res.writableEnded || res.headersSent) {
          return;
        }
        if (!result.ok) {
          reply(result.status, result.body);
          return;
        }
        tokenStore.set(sessionKey(visitorId, result.conversationId), result.token);
        rememberSecret(config, result.token);
        reply(201, {
          conversationId: result.conversationId,
          expiresAt: result.expiresAt,
          integration: realIntegration(agent),
        });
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
    return;
  }

  if (pathname === '/api/wiki-ai/agent/answer-actions') {
    if (req.method !== 'GET') {
      reply(405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}});
      return;
    }
    const conversationId = requestUrl.searchParams.get('conversationId') || '';
    const turnId = requestUrl.searchParams.get('turnId') || '';
    const attemptId = requestUrl.searchParams.get('attemptId') || '';
    const token = requireToken(conversationId);
    if (!token) {
      return;
    }
    requestAnswerActions(agent, {conversationId, turnId, attemptId, token})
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
    return;
  }

  if (pathname !== '/api/wiki-ai/agent/chat') {
    reply(404, {error: {message: 'Not found.', code: 'not_found'}});
    return;
  }
  if (req.method !== 'POST') {
    reply(405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}});
    return;
  }

  readLimitedBody(req)
    .then(async (body) => {
      let payload;
      try {
        payload = JSON.parse(body.toString('utf8') || '{}');
      } catch {
        reply(400, {error: {message: 'Request body must be JSON.', code: 'bad_json'}});
        return;
      }
      const conversationId = payload.conversationId;
      const turnId = payload.turnId;
      const message = typeof payload.message === 'string' ? payload.message.trim() : '';
      if (!isAgentPublicId(conversationId) || !isAgentPublicId(turnId)) {
        reply(400, {error: {message: 'The request is invalid.', code: 'bad_request'}});
        return;
      }
      if (!message || message.length > 12000) {
        reply(400, {
          error: {
            message: message ? 'Questions are limited to 12000 characters.' : 'A text question is required.',
            code: 'bad_question',
          },
        });
        return;
      }
      const token = requireToken(conversationId);
      if (!token) {
        return;
      }
      const modelChoice = readChatModel(payload);
      if (!modelChoice.ok) {
        reply(400, {error: {message: 'The request is invalid.', code: 'bad_model'}});
        return;
      }
      const result = await pipeAgentChat({
        agent,
        token,
        payload: {conversationId, turnId, message, model: modelChoice.model},
        res,
        extraHeaders: {...(headers || {}), ...(cookieHeader || {})},
      });
      if (result.aborted) {
        return;
      }
      if (!result.streamed && !res.headersSent && !res.writableEnded) {
        reply(result.status, result.body);
        return;
      }
      logEvent(config, {
        event: result.failed ? 'agent_upstream_error' : 'agent_stream',
        status: result.status,
        path: pathname,
        ms: Date.now() - started,
      });
    })
    .catch((error) => {
      if (!res.headersSent && !res.writableEnded) {
        const status = error.status || 400;
        reply(status, {
          error: {
            message: status === 413 ? 'Request body is too large.' : 'The request body could not be read.',
            code: error.code || 'bad_request',
          },
        });
      }
    });
}

function createProxyServer(config) {
  const agentMock = createAgentMock();
  const tokenStore = new Map();
  const sessionKey = (visitorId, conversationId) => `${visitorId}\n${conversationId}`;
  const server = http.createServer((req, res) => {
    const started = Date.now();
    const requestUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const pathname = requestUrl.pathname;
    const host = req.headers.host || '';
    const origin = req.headers.origin;
    const address = server.address();
    const boundPort = address && address.port;
    const hostText = String(host);
    const splitAt = hostText.lastIndexOf(':');
    const hostName = splitAt === -1 ? hostText : hostText.slice(0, splitAt);
    const hostPort = splitAt === -1 ? 0 : Number(hostText.slice(splitAt + 1));

    if (!boundPort || hostName !== HOST || hostPort !== boundPort) {
      sendJson(res, 403, {error: {message: 'Unexpected host.', code: 'bad_host'}});
      logEvent(config, {event: 'reject', status: 403, path: pathname, ms: Date.now() - started});
      return;
    }

    if (req.method === 'GET' && pathname === '/health') {
      sendJson(res, 200, {ok: true});
      logEvent(config, {event: 'health', status: 200, path: pathname, ms: Date.now() - started});
      return;
    }

    if (pathname.startsWith('/api/wiki-ai/agent/')) {
      if (!AGENT_ROUTES.has(pathname)) {
        sendJson(res, 404, {error: {message: 'Not found.', code: 'not_found'}});
        logEvent(config, {event: 'reject', status: 404, path: pathname, ms: Date.now() - started});
        return;
      }
      handleAgentRequest({
        config,
        agentMock,
        tokenStore,
        sessionKey,
        req,
        res,
        pathname,
        origin,
        started,
        requestUrl,
      });
      return;
    }

    if (pathname !== CHAT_PATH) {
      sendJson(res, 404, {error: {message: 'Not found.', code: 'not_found'}});
      logEvent(config, {event: 'reject', status: 404, path: pathname, ms: Date.now() - started});
      return;
    }

    const originAllowed = isAllowedOrigin(config, origin);
    const headers = originAllowed ? corsHeaders(origin) : undefined;
    if (!originAllowed) {
      sendJson(res, 403, {error: {message: 'Origin is not allowed.', code: 'bad_origin'}});
      logEvent(config, {event: 'reject', status: 403, path: pathname, ms: Date.now() - started});
      return;
    }

    if (req.method === 'OPTIONS') {
      res.writeHead(204, headers);
      res.end();
      logEvent(config, {event: 'preflight', status: 204, path: pathname, ms: Date.now() - started});
      return;
    }

    if (req.method !== 'POST') {
      sendJson(res, 405, {error: {message: 'Method not allowed.', code: 'method_not_allowed'}}, headers);
      logEvent(config, {event: 'reject', status: 405, path: pathname, ms: Date.now() - started});
      return;
    }

    if (!config.apiKey) {
      sendJson(
        res,
        503,
        {
          error: {
            message: 'The local proxy is not configured. Add an API key to tools/wiki-ai/proxy.config.local.json.',
            code: 'proxy_not_configured',
          },
        },
        headers,
      );
      logEvent(config, {event: 'not_configured', status: 503, path: pathname, ms: Date.now() - started});
      return;
    }

    readLimitedBody(req)
      .then((body) => forwardChat(config, body, res, headers, started, pathname))
      .catch((error) => {
        if (!res.headersSent && !res.writableEnded) {
          const status = error.status || 400;
          sendJson(
            res,
            status,
            {error: {message: status === 413 ? 'Request body is too large.' : 'The request body could not be read.', code: error.code || 'bad_request'}},
            headers,
          );
          logEvent(config, {event: 'bad_request', status, path: pathname, ms: Date.now() - started});
        }
        req.destroy();
      });
  });
  server.wikiAgentMock = agentMock;
  server.dropAgentSessions = () => tokenStore.clear();
  return server;
}

function forwardChat(config, body, res, headers, started, pathname) {
  let payload;
  try {
    payload = JSON.parse(body.toString('utf8') || '{}');
  } catch {
    sendJson(res, 400, {error: {message: 'Request body must be JSON.', code: 'bad_json'}}, headers);
    logEvent(config, {event: 'bad_json', status: 400, path: pathname, ms: Date.now() - started});
    return;
  }

  const question = lastUserContent(payload.messages);
  if (!question || question.invalid) {
    sendJson(res, 400, {error: {message: 'A text question is required.', code: 'empty_question'}}, headers);
    logEvent(config, {event: 'bad_question', status: 400, path: pathname, ms: Date.now() - started});
    return;
  }
  const trimmed = question.content.trim();
  if (!trimmed || trimmed.length > MAX_QUESTION_LENGTH) {
    sendJson(
      res,
      400,
      {
        error: {
          message: !trimmed
            ? 'A text question is required.'
            : `Questions are limited to ${MAX_QUESTION_LENGTH} characters.`,
          code: !trimmed ? 'empty_question' : 'question_too_long',
        },
      },
      headers,
    );
    logEvent(config, {event: 'bad_question', status: 400, path: pathname, ms: Date.now() - started});
    return;
  }

  const upstreamUrl = new URL(config.upstreamUrl);
  const transport = upstreamUrl.protocol === 'https:' ? https : http;
  const upstreamBody = JSON.stringify({
    model: config.model,
    stream: true,
    messages: [{role: 'user', content: trimmed}],
  });

  let clientClosed = false;
  const upstreamReq = transport.request(
    {
      protocol: upstreamUrl.protocol,
      hostname: upstreamUrl.hostname,
      port: upstreamUrl.port || (upstreamUrl.protocol === 'https:' ? 443 : 80),
      path: `${upstreamUrl.pathname}${upstreamUrl.search}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
        Authorization: `Bearer ${config.apiKey}`,
        'Content-Length': Buffer.byteLength(upstreamBody),
      },
      timeout: UPSTREAM_TIMEOUT_MS,
    },
    (upstreamRes) => {
      if (clientClosed) {
        upstreamRes.destroy();
        return;
      }
      const contentType = String(upstreamRes.headers['content-type'] || '');
      const status = upstreamRes.statusCode || 502;
      const streaming = status >= 200 && status < 300 && contentType.includes('text/event-stream');
      if (!streaming) {
        const chunks = [];
        let size = 0;
        upstreamRes.on('data', (chunk) => {
          size += chunk.length;
          if (size <= MAX_BODY_BYTES) {
            chunks.push(chunk);
          }
        });
        upstreamRes.on('end', () => {
          if (clientClosed || res.writableEnded) {
            return;
          }
          const responseBody = Buffer.concat(chunks);
          res.writeHead(status, {
            'Content-Type': contentType.includes('application/json')
              ? 'application/json; charset=utf-8'
              : 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store',
            ...headers,
          });
          res.end(responseBody);
          logEvent(config, {event: 'upstream_message', status, path: pathname, ms: Date.now() - started});
        });
        return;
      }

      res.writeHead(status, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
        ...headers,
      });
      if (typeof res.flushHeaders === 'function') {
        res.flushHeaders();
      }
      upstreamRes.on('data', (chunk) => {
        if (!clientClosed && !res.writableEnded) {
          res.write(chunk);
        }
      });
      upstreamRes.on('end', () => {
        if (!res.writableEnded) {
          res.end();
        }
        logEvent(config, {event: 'upstream_stream', status, path: pathname, ms: Date.now() - started});
      });
      upstreamRes.on('error', () => {
        if (!res.writableEnded) {
          res.end();
        }
      });
    },
  );

  res.on('close', () => {
    if (!res.writableFinished) {
      clientClosed = true;
      upstreamReq.destroy();
    }
  });
  upstreamReq.on('timeout', () => {
    upstreamReq.destroy();
    if (clientClosed || res.writableEnded) {
      return;
    }
    if (!res.headersSent) {
      sendJson(res, 504, {error: {message: 'The upstream request timed out.', code: 'upstream_timeout'}}, headers);
    } else if (!res.writableEnded) {
      res.end();
    }
    logEvent(config, {event: 'upstream_timeout', status: 504, path: pathname, ms: Date.now() - started});
  });
  upstreamReq.on('error', () => {
    if (clientClosed || res.destroyed) {
      return;
    }
    if (!res.headersSent) {
      sendJson(res, 502, {error: {message: 'The upstream request failed.', code: 'upstream_unreachable'}}, headers);
    } else if (!res.writableEnded) {
      res.end();
    }
    logEvent(config, {event: 'upstream_unreachable', status: 502, path: pathname, ms: Date.now() - started});
  });
  upstreamReq.end(upstreamBody);
}

function startProxy(config, options = {}) {
  const host = options.host || HOST;
  const port = options.port === undefined || options.port === null ? PORT : options.port;
  if (host !== HOST) {
    throw new Error('The proxy can only bind to 127.0.0.1.');
  }
  const server = createProxyServer(config);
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
    config = loadConfig();
  } catch (error) {
    console.error(error.message || 'Unable to start the proxy.');
    process.exit(1);
  }
  startProxy(config)
    .then((server) => {
      const address = server.address();
      if (config.agent && config.agent.enabled && !config.agent.ready) {
        console.error(
          'Wiki Agent real upstream is enabled, but the API URL or API key is missing. Mock answers will not be used.',
        );
      }
      logEvent(config, {
        event: 'listen',
        address: address && address.address,
        port: address && address.port,
        configured: Boolean(config.apiKey),
        agentUpstream: config.agent && config.agent.mode === 'real' ? 'real' : 'mock',
        agentReady: Boolean(config.agent && config.agent.ready),
        agentFeedbackWrite: Boolean(config.agent && config.agent.feedbackWrite),
        agentSupportWrite: Boolean(config.agent && config.agent.supportWrite),
      });
    })
    .catch((error) => {
      console.error(error.message || 'Unable to listen.');
      process.exit(1);
    });
}

module.exports = {
  HOST,
  PORT,
  CHAT_PATH,
  AGENT_ROUTES,
  MAX_BODY_BYTES,
  REAL_AGENT_UPSTREAM_ENABLED,
  loadConfig,
  createProxyServer,
  startProxy,
};
