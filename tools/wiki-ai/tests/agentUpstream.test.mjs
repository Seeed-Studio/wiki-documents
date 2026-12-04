import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {after, before, describe, it} from 'node:test';
import {
  applyFeedbackResult,
  createFeedbackCoordinator,
  decideFeedbackAction,
  initialDisplayedRating,
  officialFeedbackState,
  ratingFromServer,
  submitFeedback,
} from '../../../src/components/WikiAI/api/feedback.mjs';
import {normalizeIntegration, sanitizeAgentSession} from '../../../src/components/WikiAI/api/sessionState.mjs';
import {buildDebugExport} from '../../../src/components/WikiAI/api/debugExport.mjs';
import {
  chooseSupportView,
  interpretSupportHttp,
  showsRealTicketNumber,
  supportStatusKey,
} from '../../../src/components/WikiAI/api/supportTicket.mjs';
import {translate, missingLocaleKeys, LOCALES} from '../../../src/components/WikiAI/i18n.mjs';
import {
  JSON_TIMEOUT_MS,
  SUPPORT_TIMEOUT_MS,
  agentEndpoint,
  createNdjsonForwarder,
  requestAgentSupport,
  resolveAgentUpstream,
} from '../agentUpstream.cjs';
import {loadConfig, startProxy} from '../proxy.cjs';

const AGENT_KEY = 'poc-agent-upstream-key';
const TOKEN = 'tok_real_private_token_value';

function listen(server) {
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve(server.address().port));
  });
}

function close(server) {
  return new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
}

function resultLine(conversationId, turnId, attemptId = 'attempt_from_upstream') {
  return JSON.stringify({
    type: 'result',
    result: {
      conversationId,
      turnId,
      attemptId,
      reply: {
        text: 'Real guide.',
        sources: [{url: 'https://wiki.seeedstudio.com/'}, {url: 'javascript:alert(1)'}],
      },
      actions: {feedbackAvailable: true, supportAvailable: true, secret: TOKEN},
    },
  });
}

function request({port, method = 'GET', path: requestPath, headers = {}, body}) {
  const payload = body == null ? null : JSON.stringify(body);
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path: requestPath,
        method,
        agent: false,
        headers: {
          Origin: 'http://127.0.0.1:3000',
          ...(payload ? {'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload)} : {}),
          ...headers,
        },
      },
      (res) => {
        const chunks = [];
        const times = [];
        res.on('data', (chunk) => {
          chunks.push(chunk);
          times.push(Date.now());
        });
        res.on('end', () => {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: Buffer.concat(chunks).toString('utf8'),
            times,
          });
        });
      },
    );
    req.on('error', reject);
    req.end(payload || undefined);
  });
}

function cookieHeader(response) {
  const raw = response.headers['set-cookie'];
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value ? value.split(';')[0] : '';
}

function writeConfig(agent) {
  const file = path.join(os.tmpdir(), `wiki-ai-agent-${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2)}.json`);
  fs.writeFileSync(
    file,
    JSON.stringify({
      upstreamUrl: 'http://127.0.0.1:9/v1/chat/completions',
      model: 'example-search',
      apiKey: '',
      allowedOrigins: ['http://127.0.0.1:3000'],
      agent,
    }),
  );
  return file;
}

describe('real Wiki Agent upstream', {concurrency: false}, () => {
  let upstream;
  let upstreamPort;
  let requests;
  let ratings;
  let supports;
  let releaseHold;
  let nextConversation;

  before(async () => {
    requests = [];
    ratings = new Map();
    supports = new Map();
    nextConversation = 1;
    upstream = http.createServer((req, res) => {
      const chunks = [];
      req.on('data', (chunk) => chunks.push(chunk));
      req.on('end', () => {
        const url = new URL(req.url || '/', 'http://127.0.0.1');
        const bodyText = Buffer.concat(chunks).toString('utf8');
        let body = null;
        if (bodyText) {
          try {
            body = JSON.parse(bodyText);
          } catch {
            body = bodyText;
          }
        }
        const record = {
          method: req.method,
          path: url.pathname,
          authorization: req.headers.authorization,
          token: req.headers['x-wiki-conversation-token'],
          cookie: req.headers.cookie,
          body,
          closedEarly: false,
        };
        requests.push(record);
        req.on('error', () => {});
        req.on('close', () => {
          if (!res.writableEnded) {
            record.closedEarly = true;
          }
        });
        if (req.socket && typeof req.socket.setNoDelay === 'function') {
          req.socket.setNoDelay(true);
        }
        if (url.pathname === '/api/v1/sessions') {
          const conversationId = `conv_real_${nextConversation}`;
          nextConversation += 1;
          res.writeHead(201, {
            'Content-Type': 'application/json',
            'X-Wiki-Conversation-Token': TOKEN,
          });
          res.end(
            JSON.stringify({
              conversationId,
              conversationToken: TOKEN,
              expiresAt: '2099-01-01T00:00:00.000Z',
            }),
          );
          return;
        }
        if (url.pathname === '/api/v1/answer-actions') {
          const conversationId = url.searchParams.get('conversationId') || '';
          const turnId = url.searchParams.get('turnId') || '';
          const attemptId = url.searchParams.get('attemptId') || '';
          const supportKey = `${conversationId}\n${turnId}\n${attemptId}`;
          let support = supports.get(supportKey) || null;
          if (support && support.status === 'submitting' && support.reference === 'ref_poll') {
            const polls = support.polls || 0;
            if (polls === 0) {
              support = {...support, polls: 1};
              supports.set(supportKey, support);
            } else {
              support = {
                reference: 'ref_poll',
                status: 'created',
                mode: 'live',
                ticketId: 'ticket_live',
                ticketNumber: '88421',
              };
              supports.set(supportKey, support);
            }
          }
          const publicSupport = support
            ? {
                reference: support.reference,
                status: support.status,
                mode: support.mode,
                ticketId: support.ticketId,
                ticketNumber: support.ticketNumber,
                ...(support.reason ? {reason: support.reason} : {}),
              }
            : null;
          res.writeHead(200, {'Content-Type': 'application/json'});
          res.end(
            JSON.stringify({
              rating: ratings.get(`${conversationId}\n${turnId}\n${attemptId}`) || null,
              support: publicSupport,
              supportAvailable: true,
              feedbackAvailable: attemptId !== 'attempt_closed',
              conversationToken: TOKEN,
              email: 'person@example.com',
            }),
          );
          return;
        }
        if (url.pathname === '/api/v1/support-tickets') {
          const attemptId = body && body.attemptId;
          const supportKey = `${body && body.conversationId}\n${body && body.turnId}\n${attemptId}`;
          const finishSupport = (status, receipt) => {
            if (receipt && receipt.reason !== 'summary_unavailable') {
              supports.set(supportKey, receipt);
            }
            res.writeHead(status, {'Content-Type': 'application/json'});
            res.end(JSON.stringify({...receipt, conversationToken: TOKEN, email: body && body.email, department: 'secret'}));
          };
          if (attemptId === 'support_down') {
            req.socket.destroy();
            return;
          }
          if (attemptId === 'support_hang') {
            return;
          }
          if (attemptId === 'support_fail') {
            res.writeHead(500, {'Content-Type': 'application/json'});
            res.end(JSON.stringify({error: 'nope', apiKey: AGENT_KEY, conversationToken: TOKEN, email: body && body.email}));
            return;
          }
          if (attemptId === 'support_empty') {
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end('{}');
            return;
          }
          if (attemptId === 'support_conflict') {
            res.writeHead(409, {'Content-Type': 'application/json'});
            res.end(
              JSON.stringify({
                error: {message: 'used by other@example.com', code: 'support_conflict'},
                email: body && body.email,
                conversationToken: TOKEN,
              }),
            );
            return;
          }
          if (attemptId === 'support_summary') {
            finishSupport(503, {
              reference: 'ref_summary',
              status: 'retryable',
              reason: 'summary_unavailable',
              mode: 'live',
              ticketId: null,
              ticketNumber: null,
            });
            return;
          }
          if (attemptId === 'support_retryable') {
            finishSupport(503, {
              reference: 'ref_retry',
              status: 'retryable',
              mode: 'live',
              ticketId: null,
              ticketNumber: 'should-not-display',
            });
            return;
          }
          if (attemptId === 'support_review') {
            finishSupport(200, {
              reference: 'ref_review',
              status: 'needs_review',
              mode: 'live',
              ticketId: null,
              ticketNumber: 'should-not-display',
            });
            return;
          }
          if (attemptId === 'support_submitting' || attemptId === 'support_poll') {
            finishSupport(202, {
              reference: attemptId === 'support_poll' ? 'ref_poll' : 'ref_submit',
              status: 'submitting',
              mode: 'live',
              ticketId: null,
              ticketNumber: null,
            });
            return;
          }
          if (attemptId === 'support_created_plain') {
            finishSupport(200, {
              reference: 'ref_plain',
              status: 'created',
              ticketId: 'ticket_plain',
              ticketNumber: '77531',
            });
            return;
          }
          if (attemptId === 'support_created_nonum') {
            finishSupport(200, {
              reference: 'ref_nonum',
              status: 'created',
              mode: 'live',
              ticketId: 'ticket_nonum',
              ticketNumber: null,
            });
            return;
          }
          finishSupport(200, {
            reference: 'ref_live',
            status: 'created',
            mode: 'live',
            ticketId: 'ticket_live',
            ticketNumber: '88421',
          });
          return;
        }
        if (url.pathname === '/api/v1/feedback') {
          const attemptId = body && body.attemptId;
          if (attemptId === 'attempt_fail') {
            res.writeHead(500, {'Content-Type': 'application/json'});
            res.end(JSON.stringify({error: 'nope', apiKey: AGENT_KEY, conversationToken: TOKEN}));
            return;
          }
          if (attemptId === 'attempt_down') {
            req.socket.destroy();
            return;
          }
          if (attemptId === 'attempt_empty') {
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end('{}');
            return;
          }
          const rating = body && (body.rating === 'like' || body.rating === 'dislike') ? body.rating : '';
          if (!rating) {
            res.writeHead(400, {'Content-Type': 'application/json'});
            res.end(JSON.stringify({error: 'bad rating', conversationToken: TOKEN}));
            return;
          }
          const finish = () => {
            ratings.set(`${body.conversationId}\n${body.turnId}\n${attemptId}`, rating);
            if (res.writableEnded) {
              return;
            }
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify({rating, conversationToken: TOKEN, ticketNumber: '999'}));
          };
          if (attemptId === 'attempt_slow') {
            setTimeout(finish, 180);
            return;
          }
          finish();
          return;
        }
        const message = body && body.message;
        if (message === 'fail-401') {
          res.writeHead(401, {'Content-Type': 'application/json'});
          res.end(JSON.stringify({error: {message: 'unauthorized', apiKey: AGENT_KEY}}));
          return;
        }
        if (message === 'fail-403') {
          res.writeHead(403, {'Content-Type': 'application/json'});
          res.end(JSON.stringify({error: {message: 'token mismatch', conversationToken: TOKEN}}));
          return;
        }
        if (message === 'fail-429') {
          res.writeHead(429, {'Content-Type': 'application/json'});
          res.end(JSON.stringify({error: {message: 'capacity'}}));
          return;
        }
        if (message === 'hold') {
          res.writeHead(200, {'Content-Type': 'application/x-ndjson'});
          res.write(`${JSON.stringify({type: 'answer_delta', delta: 'Partial'})}\n`);
          releaseHold = () => {
            if (!res.writableEnded) {
              res.end();
            }
          };
          return;
        }
        if (message === 'cut') {
          res.writeHead(200, {'Content-Type': 'application/x-ndjson'});
          res.write(`${JSON.stringify({type: 'answer_delta', delta: 'Partial'})}\n`);
          res.end();
          return;
        }
        if (message === 'model-profile' || message === 'model-omit' || message === 'model-illegal') {
          const conversationId = body && body.conversationId;
          const turnId = body && body.turnId;
          const profile = body && (body.model === 'default' || body.model === 'flash' || body.model === 'pro') ? body.model : 'default';
          const result = {
            conversationId,
            turnId,
            attemptId: 'attempt_model',
            reply: {text: 'Real guide.', sources: [{url: 'https://wiki.seeedstudio.com/'}]},
            actions: {feedbackAvailable: true, supportAvailable: true},
            modelId: 'gemini-secret',
            provider: 'google',
          };
          if (message === 'model-profile') {
            result.model = profile;
          } else if (message === 'model-illegal') {
            result.model = 'gemini-2.5-pro';
          }
          res.writeHead(200, {'Content-Type': 'application/x-ndjson'});
          res.end(
            [
              JSON.stringify({type: 'activity', step: 'understand', label: 'Understanding your question', elapsedMs: 29}),
              JSON.stringify({type: 'activity', step: 'docs', label: 'Finding relevant information', elapsedMs: 40}),
              JSON.stringify({type: 'activity', step: 'verify', label: 'Checking the details', elapsedMs: 50}),
              JSON.stringify({type: 'activity', step: 'write', label: 'Writing your answer', elapsedMs: 60}),
              JSON.stringify({type: 'result', result}),
            ].join('\n') + '\n',
          );
          return;
        }
        if (message === 'boom') {
          res.writeHead(200, {'Content-Type': 'application/x-ndjson'});
          res.write(`${JSON.stringify({type: 'answer_delta', delta: 'Partial'})}\n`);
          res.write(`${JSON.stringify({type: 'error', message: 'The assistant could not finish.', token: TOKEN})}\n`);
          res.end();
          return;
        }
        const turnId = body && body.turnId;
        const conversationId = body && body.conversationId;
        res.writeHead(200, {'Content-Type': 'application/x-ndjson'});
        if (res.socket && typeof res.socket.setNoDelay === 'function') {
          res.socket.setNoDelay(true);
        }
        res.write(`${JSON.stringify({type: 'answer_delta', delta: 'Draft'})}\n`);
        res.write(`${JSON.stringify({type: 'trace', secret: TOKEN})}\n`);
        setTimeout(() => {
          if (res.writableEnded) {
            return;
          }
          if (message === 'reset') {
            res.write(`${JSON.stringify({type: 'answer_reset'})}\n`);
          }
          res.write(`${resultLine(conversationId, turnId)}\n`);
          res.end();
        }, 350);
      });
    });
    upstreamPort = await listen(upstream);
  });

  after(async () => {
    if (releaseHold) {
      releaseHold();
    }
    if (upstream) {
      await close(upstream);
    }
  });

  async function startAgentProxy(agent, env = {}) {
    const file = writeConfig(agent);
    const proxy = await startProxy(loadConfig(file, env), {port: 0});
    return {proxy, port: proxy.address().port, file};
  }

  it('keeps mock mode unless the real upstream is explicitly enabled', async () => {
    const example = loadConfig(new URL('../proxy.config.example.json', import.meta.url), {});
    assert.equal(example.realAgentUpstreamEnabled, false);
    assert.equal(example.agent.mode, 'mock');
    assert.equal(example.agent.apiKey, '');
    const exampleJson = JSON.parse(fs.readFileSync(new URL('../proxy.config.example.json', import.meta.url), 'utf8'));
    assert.equal(exampleJson.agent.enabled, false);
    assert.equal(exampleJson.agent.apiKey, '');
    assert.equal(exampleJson.agent.feedbackEnabled, false);
    assert.equal(exampleJson.agent.supportEnabled, false);
    assert.equal(example.agent.feedbackWrite, false);
    assert.equal(example.agent.supportWrite, false);
    assert.match(fs.readFileSync(new URL('../../../.gitignore', import.meta.url), 'utf8'), /tools\/wiki-ai\/proxy\.config\.local\.json/);
    assert.equal(fs.readFileSync(new URL('../proxy.cjs', import.meta.url), 'utf8').includes('8787'), false);

    const ignored = resolveAgentUpstream(
      {agent: {enabled: true, upstreamUrl: `http://127.0.0.1:${upstreamPort}`, apiKey: AGENT_KEY}},
      {},
      {allowFileSecrets: false},
    );
    assert.equal(ignored.ready, false);
    assert.equal(ignored.apiKey, '');
    const fromEnv = resolveAgentUpstream(
      {agent: {enabled: false, upstreamUrl: '', apiKey: ''}},
      {
        WIKI_AI_AGENT_ENABLED: '1',
        WIKI_AI_AGENT_UPSTREAM_URL: `http://127.0.0.1:${upstreamPort}`,
        WIKI_AI_AGENT_API_KEY: AGENT_KEY,
      },
      {allowFileSecrets: false},
    );
    assert.equal(fromEnv.ready, true);
    assert.equal(fromEnv.mode, 'real');
    assert.equal(fromEnv.feedbackWrite, false);
    assert.equal(fromEnv.supportWrite, false);
    const forcedMock = resolveAgentUpstream(
      {agent: {enabled: true, upstreamUrl: `http://127.0.0.1:${upstreamPort}`, apiKey: AGENT_KEY}},
      {WIKI_AI_AGENT_ENABLED: '0'},
      {allowFileSecrets: true},
    );
    assert.equal(forcedMock.mode, 'mock');
    assert.throws(() => agentEndpoint('http://127.0.0.1:9', '/trace'));
    assert.equal(resolveAgentUpstream({agent: {enabled: true, upstreamUrl: 'http://127.0.0.1:9/history', apiKey: 'k'}}, {}, {allowFileSecrets: true}).ready, false);

    const beforeCount = requests.length;
    const started = await startAgentProxy({
      enabled: false,
      upstreamUrl: `http://127.0.0.1:${upstreamPort}`,
      apiKey: AGENT_KEY,
    });
    try {
      const created = await request({port: started.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      assert.equal(created.status, 201);
      assert.equal(JSON.parse(created.body).integration.upstream, 'mock');
      assert.equal(created.body.includes(AGENT_KEY), false);
      assert.equal(requests.length, beforeCount);
      const cookie = cookieHeader(created);
      const session = JSON.parse(created.body);
      const chat = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_mock', message: 'Hello'},
      });
      assert.equal(chat.status, 200);
      assert.match(chat.body, /Use the guide/);
      assert.equal(requests.length, beforeCount);
      const lines = chat.body.trim().split('\n').map((line) => JSON.parse(line));
      const answer = lines.find((line) => line.type === 'result').result;
      const feedback = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {
          conversationId: session.conversationId,
          turnId: answer.turnId,
          attemptId: answer.attemptId,
          rating: 'like',
        },
      });
      assert.equal(feedback.status, 200);
      assert.equal(JSON.parse(feedback.body).rating, 'like');
    } finally {
      await close(started.proxy);
      fs.rmSync(started.file, {force: true});
    }
  });

  it('streams the real upstream and refuses to fall back when it fails', async () => {
    const beforeCount = requests.length;
    const started = await startAgentProxy({
      enabled: true,
      upstreamUrl: `http://127.0.0.1:${upstreamPort}`,
      apiKey: AGENT_KEY,
    });
    try {
      const created = await request({port: started.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      assert.equal(created.status, 201);
      const session = JSON.parse(created.body);
      assert.match(session.conversationId, /^conv_real_/);
      assert.equal(session.integration.feedbackWrite, false);
      assert.equal(session.integration.supportWrite, false);
      assert.equal(created.body.includes(TOKEN), false);
      assert.equal(created.body.includes(AGENT_KEY), false);
      assert.equal(JSON.stringify(created.headers).includes(TOKEN), false);
      assert.equal(JSON.stringify(created.headers).includes(AGENT_KEY), false);
      const opened = requests[beforeCount];
      assert.equal(opened.path, '/api/v1/sessions');
      assert.equal(opened.authorization, `Bearer ${AGENT_KEY}`);
      assert.equal(opened.body, null);
      assert.equal(opened.cookie, undefined);
      const cookie = cookieHeader(created);

      const chat = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {
          conversationId: session.conversationId,
          turnId: 'turn_real',
          message: 'How do I connect this board?',
          messages: [{role: 'user', content: 'SECRET_HISTORY'}],
          locale: 'zh-CN',
        },
      });
      assert.equal(chat.status, 200);
      assert.match(chat.headers['content-type'], /application\/x-ndjson/);
      assert.equal(chat.headers['cache-control'], 'private, no-store, no-cache, no-transform');
      assert.equal(chat.headers['x-accel-buffering'], 'no');
      assert.ok(chat.times.at(-1) - chat.times[0] >= 200);
      assert.equal(chat.body.includes(TOKEN), false);
      assert.equal(chat.body.includes(AGENT_KEY), false);
      assert.equal(chat.body.includes('trace'), false);
      assert.equal(chat.body.includes('javascript:'), false);
      assert.equal(chat.body.includes('SECRET_HISTORY'), false);
      assert.equal(chat.body.includes('Use the guide'), false);
      const lines = chat.body.trim().split('\n').map((line) => JSON.parse(line));
      assert.equal(lines.some((line) => line.type === 'answer_delta'), true);
      assert.equal(lines.some((line) => line.type === 'answer_reset'), false);
      const result = lines.find((line) => line.type === 'result').result;
      assert.equal(result.attemptId, 'attempt_from_upstream');
      assert.equal(result.turnId, 'turn_real');
      assert.equal(result.actions.feedbackAvailable, true);
      assert.equal(result.actions.supportAvailable, true);
      const forwarded = requests.at(-1);
      assert.equal(forwarded.path, '/api/v1/chat');
      assert.equal(forwarded.token, TOKEN);
      assert.equal(forwarded.authorization, `Bearer ${AGENT_KEY}`);
      assert.deepEqual(forwarded.body, {
        conversationId: session.conversationId,
        turnId: 'turn_real',
        message: 'How do I connect this board?',
      });

      const reset = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_real', message: 'reset'},
      });
      const resetLines = reset.body.trim().split('\n').map((line) => JSON.parse(line));
      assert.equal(resetLines.some((line) => line.type === 'answer_reset'), true);
      assert.equal(resetLines.find((line) => line.type === 'result').result.attemptId, 'attempt_from_upstream');

      const other = await request({port: started.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      const deniedCount = requests.length;
      const denied = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookieHeader(other)},
        body: {conversationId: session.conversationId, turnId: 'turn_other', message: 'Another visitor'},
      });
      assert.equal(denied.status, 403);
      assert.equal(denied.body.includes(TOKEN), false);
      assert.equal(requests.length, deniedCount);

      const missingCount = requests.length;
      started.proxy.dropAgentSessions();
      const missing = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_real', message: 'How do I connect this board?'},
      });
      assert.equal(missing.status, 403);
      assert.match(missing.body, /no longer available/);
      assert.equal(requests.length, missingCount);
    } finally {
      await close(started.proxy);
      fs.rmSync(started.file, {force: true});
    }
  });

  it('forwards flash or pro, keeps a legal result model, and rejects anything else', async () => {
    const started = await startAgentProxy({
      enabled: true,
      upstreamUrl: `http://127.0.0.1:${upstreamPort}`,
      apiKey: AGENT_KEY,
    });
    try {
      const created = await request({port: started.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      const cookie = cookieHeader(created);
      const session = JSON.parse(created.body);
      const beforeInvalid = requests.length;
      for (const model of ['hidden', 'gemini-2.5-pro', '', 1, null, ['pro']]) {
        const rejected = await request({
          port: started.port,
          method: 'POST',
          path: '/api/wiki-ai/agent/chat',
          headers: {Cookie: cookie},
          body: {conversationId: session.conversationId, turnId: 'turn_bad_model', message: 'Hello', model},
        });
        assert.equal(rejected.status, 400);
        assert.equal(JSON.parse(rejected.body).error.code, 'bad_model');
        assert.equal(rejected.body.includes(AGENT_KEY), false);
        assert.equal(rejected.body.includes(TOKEN), false);
      }
      assert.equal(requests.length, beforeInvalid);

      const flash = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_flash', message: 'model-profile', model: 'flash'},
      });
      assert.equal(flash.status, 200);
      const flashForwarded = requests.at(-1);
      assert.deepEqual(flashForwarded.body, {
        conversationId: session.conversationId,
        turnId: 'turn_flash',
        message: 'model-profile',
        model: 'flash',
      });
      const flashLines = flash.body.trim().split('\n').map((line) => JSON.parse(line));
      assert.deepEqual(
        flashLines.filter((line) => line.type === 'activity').map((line) => line.step),
        ['understand', 'docs', 'verify', 'write'],
      );
      const flashResult = flashLines.find((line) => line.type === 'result').result;
      assert.equal(flashResult.model, 'flash');
      assert.equal(flashResult.actions.feedbackAvailable, true);
      assert.equal(flashResult.actions.supportAvailable, true);
      assert.equal(flash.body.includes('gemini-secret'), false);
      assert.equal(flash.body.includes('google'), false);
      assert.equal(Object.hasOwn(flashResult, 'modelId'), false);
      assert.equal(Object.hasOwn(flashResult, 'provider'), false);

      const pro = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_pro', message: 'model-profile', model: 'pro'},
      });
      assert.equal(requests.at(-1).body.model, 'pro');
      assert.equal(pro.body.trim().split('\n').map((line) => JSON.parse(line)).find((line) => line.type === 'result').result.model, 'pro');

      const omittedCount = requests.length;
      const omitted = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_default', message: 'model-omit'},
      });
      assert.equal(requests.length, omittedCount + 1);
      assert.equal(Object.hasOwn(requests.at(-1).body, 'model'), false);
      assert.equal(Object.hasOwn(omitted.body.trim().split('\n').map((line) => JSON.parse(line)).find((line) => line.type === 'result').result, 'model'), false);
      assert.equal(omitted.body.includes('gemini-secret'), false);

      const illegal = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_illegal_result', message: 'model-illegal', model: 'default'},
      });
      assert.equal(requests.at(-1).body.model, 'default');
      const illegalResult = illegal.body.trim().split('\n').map((line) => JSON.parse(line)).find((line) => line.type === 'result').result;
      assert.equal(Object.hasOwn(illegalResult, 'model'), false);
      assert.equal(illegalResult.reply.text, 'Real guide.');
      assert.equal(illegal.body.includes('gemini-2.5-pro'), false);
    } finally {
      await close(started.proxy);
      fs.rmSync(started.file, {force: true});
    }
  });

  it('blocks real feedback and support writes while keeping answer availability', async () => {
    const started = await startAgentProxy({
      enabled: true,
      upstreamUrl: `http://127.0.0.1:${upstreamPort}`,
      apiKey: AGENT_KEY,
    });
    try {
      const created = await request({port: started.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      const cookie = cookieHeader(created);
      const session = JSON.parse(created.body);
      await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_actions', message: 'status'},
      });
      const beforeWrites = requests.length;
      const feedback = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {
          conversationId: session.conversationId,
          turnId: 'turn_actions',
          attemptId: 'attempt_from_upstream',
          rating: 'like',
        },
      });
      assert.equal(feedback.status, 403);
      const feedbackBody = JSON.parse(feedback.body);
      assert.equal(feedbackBody.error.code, 'agent_write_disabled');
      assert.equal(Object.hasOwn(feedbackBody, 'rating'), false);
      const support = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: {
          conversationId: session.conversationId,
          turnId: 'turn_actions',
          attemptId: 'attempt_from_upstream',
          email: 'person@example.com',
          name: 'Ada',
          note: 'Please help',
        },
      });
      assert.equal(support.status, 403);
      assert.equal(JSON.parse(support.body).error.code, 'agent_write_disabled');
      assert.equal(support.body.includes('person@example.com'), false);
      assert.equal(support.body.includes('999'), false);
      assert.equal(requests.length, beforeWrites);
      assert.equal(requests.some((item) => item.path.includes('feedback') || item.path.includes('support')), false);
      assert.equal(requests.some((item) => /trace|history|preview|operator/.test(item.path)), false);

      const actions = await request({
        port: started.port,
        method: 'GET',
        path: `/api/wiki-ai/agent/answer-actions?conversationId=${session.conversationId}&turnId=turn_actions&attemptId=attempt_from_upstream`,
        headers: {Cookie: cookie},
      });
      assert.equal(actions.status, 200);
      const parsed = JSON.parse(actions.body);
      assert.equal(parsed.feedbackAvailable, true);
      assert.equal(parsed.supportAvailable, true);
      assert.equal(actions.body.includes(TOKEN), false);
      assert.equal(actions.body.includes('person@example.com'), false);
      assert.equal(requests.at(-1).path, '/api/v1/answer-actions');
      assert.equal(requests.at(-1).token, TOKEN);
    } finally {
      await close(started.proxy);
      fs.rmSync(started.file, {force: true});
    }
  });

  it('reports upstream HTTP errors and disconnects without a mock answer', async () => {
    const started = await startAgentProxy({
      enabled: true,
      upstreamUrl: `http://127.0.0.1:${upstreamPort}`,
      apiKey: AGENT_KEY,
    });
    try {
      const created = await request({port: started.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      const cookie = cookieHeader(created);
      const session = JSON.parse(created.body);
      const denied = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_denied', message: 'fail-403'},
      });
      assert.equal(denied.status, 403);
      assert.equal(JSON.parse(denied.body).error.code, 'session_unavailable');
      assert.equal(denied.body.includes(TOKEN), false);
      assert.equal(denied.body.includes('Use the guide'), false);
      const unauthorized = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_auth', message: 'fail-401'},
      });
      assert.equal(unauthorized.status, 401);
      assert.equal(unauthorized.body.includes(AGENT_KEY), false);
      const busy = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_busy', message: 'fail-429'},
      });
      assert.equal(busy.status, 429);
      assert.match(busy.body, /not a conversation limit/);
      const failed = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_boom', message: 'boom'},
      });
      assert.match(failed.body, /answer_delta/);
      assert.match(failed.body, /"type":"error"/);
      assert.equal(failed.body.includes(TOKEN), false);
      assert.equal(failed.body.includes('Use the guide'), false);
      const cut = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_cut', message: 'cut'},
      });
      assert.match(cut.body, /Partial/);
      assert.equal(cut.body.includes('attempt_from_upstream'), false);
      assert.equal(cut.body.includes('Use the guide'), false);
    } finally {
      await close(started.proxy);
      fs.rmSync(started.file, {force: true});
    }
  });

  it('does not replace a refused real connection with the mock answer', async () => {
    const closed = http.createServer((_req, res) => res.end('nope'));
    const closedPort = await listen(closed);
    await close(closed);
    const started = await startAgentProxy({
      enabled: true,
      upstreamUrl: `http://127.0.0.1:${closedPort}`,
      apiKey: AGENT_KEY,
    });
    try {
      const created = await request({port: started.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      assert.equal(created.status, 502);
      assert.equal(JSON.parse(created.body).error.code, 'agent_upstream_unreachable');
      assert.equal(created.body.includes('Use the guide'), false);
      assert.equal(created.body.includes(AGENT_KEY), false);
      assert.equal(started.proxy.wikiAgentMock.dangerTokens().length, 0);
    } finally {
      await close(started.proxy);
      fs.rmSync(started.file, {force: true});
    }

    const incomplete = await startAgentProxy({enabled: true, upstreamUrl: '', apiKey: ''}, {WIKI_AI_AGENT_ENABLED: '1'});
    try {
      const created = await request({
        port: incomplete.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/sessions',
        body: {},
      });
      assert.equal(created.status, 503);
      assert.equal(JSON.parse(created.body).error.code, 'agent_upstream_not_configured');
      assert.equal(created.body.includes('Use the guide'), false);
      assert.equal(incomplete.proxy.wikiAgentMock.dangerTokens().length, 0);
    } finally {
      await close(incomplete.proxy);
      fs.rmSync(incomplete.file, {force: true});
    }
  });

  it('forwards NDJSON lines as they arrive and keeps secrets out of the browser payload', async () => {
    const lines = [];
    const forwarder = createNdjsonForwarder({
      secrets: [TOKEN],
      onLine(line) {
        lines.push(line);
      },
    });
    const text = `${JSON.stringify({type: 'answer_delta', delta: '导'})}\n${JSON.stringify({type: 'trace', secret: TOKEN})}\n`;
    const bytes = Buffer.from(text);
    forwarder.push(bytes.subarray(0, 12));
    forwarder.push(bytes.subarray(12));
    forwarder.push(Buffer.from(`${JSON.stringify({type: 'answer_delta', delta: TOKEN})}\n`));
    forwarder.end();
    assert.equal(JSON.parse(lines[0]).delta, '导');
    assert.equal(lines.some((line) => line.includes('trace')), false);
    assert.equal(lines.some((line) => line.includes(TOKEN)), false);
    assert.equal(JSON.parse(lines.at(-1)).type, 'error');

    const clean = sanitizeAgentSession({
      status: 'active',
      server: true,
      apiKey: AGENT_KEY,
      conversationToken: TOKEN,
      integration: {upstream: 'real', feedbackWrite: false, supportWrite: false, apiKey: AGENT_KEY},
    });
    assert.equal(JSON.stringify(clean).includes(AGENT_KEY), false);
    assert.equal(JSON.stringify(clean).includes(TOKEN), false);
    assert.deepEqual(clean.integration, normalizeIntegration({upstream: 'real', feedbackWrite: false, supportWrite: false}));
    assert.equal(normalizeIntegration(null).upstream, 'mock');

    const view = interpretSupportHttp(403, {
      error: {code: 'agent_write_disabled', message: 'Support tickets are not created during this real Wiki Agent integration. Nothing was submitted.'},
    });
    assert.equal(view.kind, 'write_disabled');
    assert.equal(view.sent, false);
    assert.equal(view.kind === 'created', false);
    await assert.rejects(
      submitFeedback(
        {conversationId: 'conv_real_1', turnId: 'turn_real', attemptId: 'attempt_from_upstream', rating: 'like'},
        {
          url: 'http://127.0.0.1:9/feedback',
          fetchImpl: async () =>
            new Response(JSON.stringify({error: {code: 'agent_write_disabled', message: 'blocked'}}), {
              status: 403,
              headers: {'Content-Type': 'application/json'},
            }),
        },
      ),
      (error) => error.code === 'agent_write_disabled',
    );
    assert.equal(translate('en', 'error.feedbackDisabled').includes('Nothing was saved'), true);
    assert.equal(translate('zh-CN', 'support.writeDisabled').includes('没有提交'), true);
    assert.equal(translate('en', 'test.note.agentReal').includes('real upstream'), true);
    for (const locale of LOCALES) {
      assert.deepEqual(missingLocaleKeys(locale), []);
    }
    const browserSource = fs.readFileSync(new URL('../../../src/components/WikiAI/config.js', import.meta.url), 'utf8');
    assert.equal(browserSource.includes(AGENT_KEY), false);
    assert.equal(browserSource.includes('WIKI_AI_AGENT_API_KEY'), false);
  });

  it('forwards real feedback only when explicitly enabled and still blocks support tickets', async () => {
    const upstreamUrl = `http://127.0.0.1:${upstreamPort}`;
    const switchedOn = resolveAgentUpstream(
      {agent: {enabled: true, upstreamUrl, apiKey: AGENT_KEY, feedbackEnabled: false}},
      {WIKI_AI_AGENT_ENABLED: '1', WIKI_AI_AGENT_FEEDBACK_ENABLED: '1'},
      {allowFileSecrets: true},
    );
    assert.equal(switchedOn.ready, true);
    assert.equal(switchedOn.feedbackWrite, true);
    const fromFile = resolveAgentUpstream(
      {agent: {enabled: true, upstreamUrl, apiKey: AGENT_KEY, feedbackEnabled: true}},
      {},
      {allowFileSecrets: true},
    );
    assert.equal(fromFile.feedbackWrite, true);
    const forcedOff = resolveAgentUpstream(
      {agent: {enabled: true, upstreamUrl, apiKey: AGENT_KEY, feedbackEnabled: true}},
      {WIKI_AI_AGENT_FEEDBACK_ENABLED: '0'},
      {allowFileSecrets: true},
    );
    assert.equal(forcedOff.mode, 'real');
    assert.equal(forcedOff.feedbackWrite, false);
    const mockDespiteFlag = resolveAgentUpstream(
      {agent: {enabled: false, upstreamUrl, apiKey: AGENT_KEY, feedbackEnabled: true}},
      {WIKI_AI_AGENT_FEEDBACK_ENABLED: '1'},
      {allowFileSecrets: true},
    );
    assert.equal(mockDespiteFlag.mode, 'mock');
    assert.equal(mockDespiteFlag.feedbackWrite, false);
    assert.equal(officialFeedbackState({complete: true, feedbackAvailable: false, feedbackWrite: true}), 'hidden');
    assert.equal(officialFeedbackState({complete: false, feedbackAvailable: true, feedbackWrite: true}), 'hidden');
    assert.equal(officialFeedbackState({complete: true, feedbackAvailable: true, feedbackWrite: false}), 'disabled');
    assert.equal(officialFeedbackState({complete: true, feedbackAvailable: true, feedbackWrite: true}), 'ready');
    assert.equal(initialDisplayedRating({cached: 'like', stored: 'dislike'}), 'like');
    assert.equal(ratingFromServer('like'), 'like');
    assert.equal(ratingFromServer(null), null);
    let restored = initialDisplayedRating({cached: 'like', stored: null});
    restored = ratingFromServer(null);
    assert.equal(restored, null);
    assert.equal(applyFeedbackResult({confirmed: 'like', ok: false, rating: 'dislike'}).rating, 'like');
    assert.equal(decideFeedbackAction({confirmed: 'like', choice: 'like'}).send, false);
    assert.equal(decideFeedbackAction({confirmed: 'like', pending: true, choice: 'dislike'}).send, false);
    assert.equal(decideFeedbackAction({confirmed: 'like', choice: 'dislike'}).send, true);
    const coordinator = createFeedbackCoordinator();
    const loadTicket = coordinator.beginLoad();
    const staleSubmit = coordinator.beginSubmit();
    const currentSubmit = coordinator.beginSubmit();
    assert.equal(coordinator.loadCurrent(loadTicket), false);
    assert.equal(coordinator.submitCurrent(staleSubmit), false);
    assert.equal(coordinator.submitCurrent(currentSubmit), true);
    coordinator.invalidate();
    assert.equal(coordinator.submitCurrent(currentSubmit), false);
    const nextLoad = coordinator.beginLoad();
    assert.equal(coordinator.loadCurrent(nextLoad), true);
    assert.equal(coordinator.loadCurrent(loadTicket), false);
    assert.equal(translate('en', 'test.note.agentRealFeedback').includes('Support tickets are not created'), true);
    assert.equal(translate('zh-CN', 'test.note.agentRealFeedback').includes('不会创建'), true);
    const browserSource = fs.readFileSync(new URL('../../../src/components/WikiAI/config.js', import.meta.url), 'utf8');
    assert.equal(browserSource.includes('WIKI_AI_AGENT_FEEDBACK_ENABLED'), false);
    assert.equal(browserSource.includes('WIKI_AI_AGENT_API_KEY'), false);
    assert.equal(browserSource.includes(AGENT_KEY), false);

    const started = await startAgentProxy(
      {enabled: true, upstreamUrl, apiKey: AGENT_KEY},
      {WIKI_AI_AGENT_ENABLED: '1', WIKI_AI_AGENT_FEEDBACK_ENABLED: '1'},
    );
    try {
      const before = requests.length;
      const created = await request({port: started.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      assert.equal(created.status, 201);
      const session = JSON.parse(created.body);
      assert.equal(session.integration.upstream, 'real');
      assert.equal(session.integration.feedbackWrite, true);
      assert.equal(session.integration.supportWrite, false);
      assert.equal(created.body.includes(TOKEN), false);
      assert.equal(created.body.includes(AGENT_KEY), false);
      const cookie = cookieHeader(created);
      const feedbackRequests = () => requests.slice(before).filter((item) => item.path === '/api/v1/feedback');
      const like = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {
          conversationId: session.conversationId,
          turnId: 'turn_rate',
          attemptId: 'attempt_rate',
          rating: 'like',
          upstreamUrl: 'http://evil.example',
          apiKey: AGENT_KEY,
          conversationToken: TOKEN,
        },
      });
      assert.equal(like.status, 200);
      assert.deepEqual(JSON.parse(like.body), {rating: 'like'});
      assert.equal(like.body.includes(TOKEN), false);
      assert.equal(like.body.includes(AGENT_KEY), false);
      assert.equal(like.body.includes('999'), false);
      assert.equal(JSON.stringify(like.headers).includes(TOKEN), false);
      assert.equal(JSON.stringify(like.headers).includes(AGENT_KEY), false);
      const forwardedLike = feedbackRequests().at(-1);
      assert.equal(forwardedLike.method, 'POST');
      assert.equal(forwardedLike.authorization, `Bearer ${AGENT_KEY}`);
      assert.equal(forwardedLike.token, TOKEN);
      assert.equal(forwardedLike.cookie, undefined);
      assert.deepEqual(forwardedLike.body, {
        conversationId: session.conversationId,
        turnId: 'turn_rate',
        attemptId: 'attempt_rate',
        rating: 'like',
      });
      const repeated = decideFeedbackAction({confirmed: JSON.parse(like.body).rating, choice: 'like'});
      assert.equal(repeated.send, false);
      const afterRepeat = feedbackRequests().length;
      assert.equal(feedbackRequests().length, afterRepeat);
      const dislike = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {
          conversationId: session.conversationId,
          turnId: 'turn_rate',
          attemptId: 'attempt_rate',
          rating: 'dislike',
        },
      });
      assert.equal(dislike.status, 200);
      assert.deepEqual(JSON.parse(dislike.body), {rating: 'dislike'});
      assert.equal(feedbackRequests().at(-1).body.rating, 'dislike');
      assert.equal(feedbackRequests().at(-1).authorization, `Bearer ${AGENT_KEY}`);
      assert.equal(feedbackRequests().at(-1).token, TOKEN);
      const actions = await request({
        port: started.port,
        method: 'GET',
        path: `/api/wiki-ai/agent/answer-actions?conversationId=${encodeURIComponent(session.conversationId)}&turnId=turn_rate&attemptId=attempt_rate`,
        headers: {Cookie: cookie},
      });
      assert.equal(actions.status, 200);
      const saved = JSON.parse(actions.body);
      assert.equal(saved.rating, 'dislike');
      assert.equal(saved.feedbackAvailable, true);
      assert.equal(saved.supportAvailable, true);
      assert.equal(ratingFromServer(saved.rating), 'dislike');
      assert.equal(actions.body.includes(TOKEN), false);
      assert.equal(actions.body.includes('person@example.com'), false);
      const fresh = await request({
        port: started.port,
        method: 'GET',
        path: `/api/wiki-ai/agent/answer-actions?conversationId=${encodeURIComponent(session.conversationId)}&turnId=turn_rate&attemptId=attempt_fresh`,
        headers: {Cookie: cookie},
      });
      assert.equal(JSON.parse(fresh.body).rating, null);
      assert.equal(ratingFromServer(JSON.parse(fresh.body).rating), null);
      const closed = await request({
        port: started.port,
        method: 'GET',
        path: `/api/wiki-ai/agent/answer-actions?conversationId=${encodeURIComponent(session.conversationId)}&turnId=turn_rate&attemptId=attempt_closed`,
        headers: {Cookie: cookie},
      });
      const closedBody = JSON.parse(closed.body);
      assert.equal(closedBody.feedbackAvailable, false);
      assert.equal(
        officialFeedbackState({complete: true, feedbackAvailable: closedBody.feedbackAvailable, feedbackWrite: true}),
        'hidden',
      );
      const race = createFeedbackCoordinator();
      const slowTicket = race.beginSubmit();
      const fastTicket = race.beginSubmit();
      const slowPromise = request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_race', attemptId: 'attempt_slow', rating: 'like'},
      });
      const fastPromise = request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_race', attemptId: 'attempt_fast', rating: 'dislike'},
      });
      const [slowResponse, fastResponse] = await Promise.all([slowPromise, fastPromise]);
      assert.equal(slowResponse.status, 200);
      assert.equal(fastResponse.status, 200);
      let visible = null;
      for (const item of [
        {ticket: slowTicket, response: slowResponse},
        {ticket: fastTicket, response: fastResponse},
      ]) {
        if (!race.submitCurrent(item.ticket)) {
          continue;
        }
        visible = applyFeedbackResult({
          confirmed: visible,
          ok: item.response.status === 200,
          rating: JSON.parse(item.response.body).rating,
        }).rating;
      }
      assert.equal(visible, 'dislike');
      assert.equal(race.submitCurrent(slowTicket), false);
      const failed = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_rate', attemptId: 'attempt_fail', rating: 'like'},
      });
      assert.equal(failed.status, 502);
      assert.equal(JSON.parse(failed.body).error.code, 'agent_upstream_unexpected');
      assert.equal(Object.hasOwn(JSON.parse(failed.body), 'rating'), false);
      assert.equal(failed.body.includes(TOKEN), false);
      assert.equal(failed.body.includes(AGENT_KEY), false);
      assert.equal(failed.body.includes('Use the guide'), false);
      assert.equal(applyFeedbackResult({confirmed: 'dislike', ok: false}).rating, 'dislike');
      const empty = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_rate', attemptId: 'attempt_empty', rating: 'like'},
      });
      assert.equal(empty.status, 502);
      assert.equal(JSON.parse(empty.body).error.code, 'agent_upstream_unexpected');
      assert.equal(Object.hasOwn(JSON.parse(empty.body), 'rating'), false);
      const down = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_rate', attemptId: 'attempt_down', rating: 'like'},
      });
      assert.equal(down.status, 502);
      assert.equal(JSON.parse(down.body).error.code, 'agent_upstream_unreachable');
      assert.equal(down.body.includes('Use the guide'), false);
      assert.equal(Object.hasOwn(JSON.parse(down.body), 'rating'), false);
      const beforeInvalid = feedbackRequests().length;
      const badRating = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_rate', attemptId: 'attempt_rate', rating: 'love'},
      });
      assert.equal(badRating.status, 400);
      assert.equal(JSON.parse(badRating.body).error.code, 'bad_rating');
      const badId = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {conversationId: '../secret', turnId: 'turn_rate', attemptId: 'attempt_rate', rating: 'like'},
      });
      assert.equal(badId.status, 400);
      assert.equal(JSON.parse(badId.body).error.code, 'bad_request');
      assert.equal(feedbackRequests().length, beforeInvalid);
      const other = await request({port: started.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      const beforeForeign = feedbackRequests().length;
      const foreign = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookieHeader(other)},
        body: {conversationId: session.conversationId, turnId: 'turn_rate', attemptId: 'attempt_rate', rating: 'like'},
      });
      assert.equal(foreign.status, 403);
      assert.equal(JSON.parse(foreign.body).error.code, 'session_unavailable');
      assert.equal(foreign.body.includes(TOKEN), false);
      assert.equal(feedbackRequests().length, beforeForeign);
      started.proxy.dropAgentSessions();
      const beforeMissing = feedbackRequests().length;
      const missing = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_rate', attemptId: 'attempt_rate', rating: 'like'},
      });
      assert.equal(missing.status, 403);
      assert.equal(JSON.parse(missing.body).error.code, 'session_unavailable');
      assert.equal(feedbackRequests().length, beforeMissing);
      const beforeSupport = requests.length;
      const support = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: {
          conversationId: session.conversationId,
          turnId: 'turn_rate',
          attemptId: 'attempt_rate',
          email: 'person@example.com',
          name: 'Ada',
          note: 'Please help',
        },
      });
      assert.equal(support.status, 403);
      assert.equal(JSON.parse(support.body).error.code, 'agent_write_disabled');
      assert.equal(support.body.includes('person@example.com'), false);
      assert.equal(support.body.includes('999'), false);
      assert.equal(support.body.includes(TOKEN), false);
      assert.equal(requests.length, beforeSupport);
      assert.equal(requests.some((item) => item.path === '/api/v1/support-tickets'), false);
    } finally {
      await close(started.proxy);
      fs.rmSync(started.file, {force: true});
    }

    const fileStarted = await startAgentProxy(
      {enabled: true, upstreamUrl, apiKey: AGENT_KEY, feedbackEnabled: true},
      {},
    );
    try {
      const beforeFile = requests.length;
      const created = await request({port: fileStarted.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      const session = JSON.parse(created.body);
      assert.equal(session.integration.feedbackWrite, true);
      assert.equal(session.integration.supportWrite, false);
      const filed = await request({
        port: fileStarted.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookieHeader(created)},
        body: {conversationId: session.conversationId, turnId: 'turn_file', attemptId: 'attempt_file', rating: 'like'},
      });
      assert.equal(filed.status, 200);
      assert.deepEqual(JSON.parse(filed.body), {rating: 'like'});
      assert.equal(requests.slice(beforeFile).some((item) => item.path === '/api/v1/feedback'), true);
      assert.equal(requests.slice(beforeFile).some((item) => item.path === '/api/v1/support-tickets'), false);
    } finally {
      await close(fileStarted.proxy);
      fs.rmSync(fileStarted.file, {force: true});
    }

    const blocked = await startAgentProxy(
      {enabled: true, upstreamUrl, apiKey: AGENT_KEY, feedbackEnabled: true},
      {WIKI_AI_AGENT_FEEDBACK_ENABLED: '0'},
    );
    try {
      const beforeBlocked = requests.length;
      const created = await request({port: blocked.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      const session = JSON.parse(created.body);
      assert.equal(session.integration.feedbackWrite, false);
      assert.equal(session.integration.supportWrite, false);
      const denied = await request({
        port: blocked.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookieHeader(created)},
        body: {conversationId: session.conversationId, turnId: 'turn_file', attemptId: 'attempt_file', rating: 'like'},
      });
      assert.equal(denied.status, 403);
      assert.equal(JSON.parse(denied.body).error.code, 'agent_write_disabled');
      assert.equal(Object.hasOwn(JSON.parse(denied.body), 'rating'), false);
      assert.equal(requests.slice(beforeBlocked).some((item) => item.path === '/api/v1/feedback'), false);
      const ticket = await request({
        port: blocked.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookieHeader(created)},
        body: {
          conversationId: session.conversationId,
          turnId: 'turn_file',
          attemptId: 'attempt_file',
          email: 'person@example.com',
          note: 'no',
        },
      });
      assert.equal(ticket.status, 403);
      assert.equal(JSON.parse(ticket.body).error.code, 'agent_write_disabled');
      assert.equal(requests.slice(beforeBlocked).some((item) => item.path.includes('support')), false);
    } finally {
      await close(blocked.proxy);
      fs.rmSync(blocked.file, {force: true});
    }

    const mocked = await startAgentProxy(
      {enabled: false, upstreamUrl, apiKey: AGENT_KEY, feedbackEnabled: true},
      {WIKI_AI_AGENT_FEEDBACK_ENABLED: '1'},
    );
    try {
      const beforeMock = requests.length;
      const created = await request({port: mocked.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      assert.equal(JSON.parse(created.body).integration.upstream, 'mock');
      assert.equal(JSON.parse(created.body).integration.feedbackWrite, true);
      const cookie = cookieHeader(created);
      const session = JSON.parse(created.body);
      const chat = await request({
        port: mocked.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_mock_feedback', message: 'Hello'},
      });
      assert.equal(chat.status, 200);
      const answer = chat.body
        .trim()
        .split('\n')
        .map((line) => JSON.parse(line))
        .find((line) => line.type === 'result').result;
      const feedback = await request({
        port: mocked.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {
          conversationId: session.conversationId,
          turnId: answer.turnId,
          attemptId: answer.attemptId,
          rating: 'like',
        },
      });
      assert.equal(feedback.status, 200);
      assert.equal(JSON.parse(feedback.body).rating, 'like');
      const changed = await request({
        port: mocked.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {
          conversationId: session.conversationId,
          turnId: answer.turnId,
          attemptId: answer.attemptId,
          rating: 'dislike',
        },
      });
      assert.equal(JSON.parse(changed.body).rating, 'dislike');
      const restoredActions = await request({
        port: mocked.port,
        method: 'GET',
        path: `/api/wiki-ai/agent/answer-actions?conversationId=${encodeURIComponent(session.conversationId)}&turnId=${encodeURIComponent(answer.turnId)}&attemptId=${encodeURIComponent(answer.attemptId)}`,
        headers: {Cookie: cookie},
      });
      assert.equal(JSON.parse(restoredActions.body).rating, 'dislike');
      assert.equal(requests.length, beforeMock);
    } finally {
      await close(mocked.proxy);
      fs.rmSync(mocked.file, {force: true});
    }
  });

  it('forwards real support tickets only when the support switch is explicitly enabled', async () => {
    const upstreamUrl = `http://127.0.0.1:${upstreamPort}`;
    const switchedOn = resolveAgentUpstream(
      {agent: {enabled: true, upstreamUrl, apiKey: AGENT_KEY, feedbackEnabled: false, supportEnabled: false}},
      {WIKI_AI_AGENT_ENABLED: '1', WIKI_AI_AGENT_SUPPORT_ENABLED: '1'},
      {allowFileSecrets: true},
    );
    assert.equal(switchedOn.ready, true);
    assert.equal(switchedOn.supportWrite, true);
    assert.equal(switchedOn.feedbackWrite, false);
    const fromFile = resolveAgentUpstream(
      {agent: {enabled: true, upstreamUrl, apiKey: AGENT_KEY, supportEnabled: true, feedbackEnabled: false}},
      {},
      {allowFileSecrets: true},
    );
    assert.equal(fromFile.supportWrite, true);
    assert.equal(fromFile.feedbackWrite, false);
    const forcedOff = resolveAgentUpstream(
      {agent: {enabled: true, upstreamUrl, apiKey: AGENT_KEY, supportEnabled: true}},
      {WIKI_AI_AGENT_SUPPORT_ENABLED: '0'},
      {allowFileSecrets: true},
    );
    assert.equal(forcedOff.mode, 'real');
    assert.equal(forcedOff.supportWrite, false);
    assert.equal(forcedOff.feedbackWrite, false);
    const feedbackDoesNotOpenSupport = resolveAgentUpstream(
      {agent: {enabled: true, upstreamUrl, apiKey: AGENT_KEY, feedbackEnabled: true, supportEnabled: false}},
      {WIKI_AI_AGENT_FEEDBACK_ENABLED: '1'},
      {allowFileSecrets: true},
    );
    assert.equal(feedbackDoesNotOpenSupport.feedbackWrite, true);
    assert.equal(feedbackDoesNotOpenSupport.supportWrite, false);
    const supportDoesNotOpenFeedback = resolveAgentUpstream(
      {agent: {enabled: true, upstreamUrl, apiKey: AGENT_KEY, feedbackEnabled: false, supportEnabled: false}},
      {WIKI_AI_AGENT_ENABLED: '1', WIKI_AI_AGENT_SUPPORT_ENABLED: 'real', WIKI_AI_AGENT_FEEDBACK_ENABLED: '0'},
      {allowFileSecrets: true},
    );
    assert.equal(supportDoesNotOpenFeedback.supportWrite, true);
    assert.equal(supportDoesNotOpenFeedback.feedbackWrite, false);
    const mockDespiteFlag = resolveAgentUpstream(
      {agent: {enabled: false, upstreamUrl, apiKey: AGENT_KEY, supportEnabled: true}},
      {WIKI_AI_AGENT_SUPPORT_ENABLED: '1'},
      {allowFileSecrets: true},
    );
    assert.equal(mockDespiteFlag.mode, 'mock');
    assert.equal(mockDespiteFlag.supportWrite, false);
    const browserSource = fs.readFileSync(new URL('../../../src/components/WikiAI/config.js', import.meta.url), 'utf8');
    assert.equal(browserSource.includes('WIKI_AI_AGENT_SUPPORT_ENABLED'), false);
    assert.equal(browserSource.includes('WIKI_AI_AGENT_API_KEY'), false);
    for (const locale of LOCALES) {
      const banner = translate(locale, 'support.realBanner');
      const created = translate(locale, 'support.realCreated', {ticketNumber: '88421'});
      const review = translate(locale, 'support.realNeedsReview', {reference: 'ref_review'});
      assert.equal(created.includes('88421'), true);
      assert.equal(review.includes('ref_review'), true);
      assert.equal(review.includes('88421'), false);
      for (const text of [banner, created, review, translate(locale, 'support.realRetryable'), translate(locale, 'support.disclosure'), translate(locale, 'support.scope')]) {
        assert.equal(/confirmation email|确认邮件|確認メール|correo de confirmación|e-mail de confirmação/i.test(text), false);
      }
      assert.equal(translate(locale, 'support.scope').length > 0, true);
    }
    assert.equal(translate('zh-CN', 'support.disclosure').includes('摘要'), true);
    assert.equal(translate('zh-CN', 'support.scope').includes('不一定'), true);

    const ticketBody = (session, attemptId, extra = {}) => ({
      conversationId: session.conversationId,
      turnId: 'turn_support',
      attemptId,
      email: 'person@example.com',
      name: 'Ada',
      note: 'Please help',
      message: 'SECRET_QUESTION',
      answer: 'SECRET_ANSWER',
      department: 'support',
      status: 'open',
      apiKey: AGENT_KEY,
      conversationToken: TOKEN,
      history: [{role: 'user', content: 'SECRET_HISTORY'}],
      ...extra,
    });

    const started = await startAgentProxy(
      {enabled: true, upstreamUrl, apiKey: AGENT_KEY, feedbackEnabled: true, supportEnabled: false},
      {WIKI_AI_AGENT_ENABLED: '1', WIKI_AI_AGENT_SUPPORT_ENABLED: '1', WIKI_AI_AGENT_FEEDBACK_ENABLED: '0'},
    );
    try {
      const before = requests.length;
      const created = await request({port: started.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      assert.equal(created.status, 201);
      const session = JSON.parse(created.body);
      assert.equal(session.integration.upstream, 'real');
      assert.equal(session.integration.supportWrite, true);
      assert.equal(session.integration.feedbackWrite, false);
      assert.equal(created.body.includes(TOKEN), false);
      assert.equal(created.body.includes(AGENT_KEY), false);
      const cookie = cookieHeader(created);
      const supportRequests = () => requests.slice(before).filter((item) => item.path === '/api/v1/support-tickets');
      const deniedFeedback = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_support', attemptId: 'support_created', rating: 'like'},
      });
      assert.equal(deniedFeedback.status, 403);
      assert.equal(JSON.parse(deniedFeedback.body).error.code, 'agent_write_disabled');
      const createdTicket = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_created'),
      });
      assert.equal(createdTicket.status, 200);
      const createdBody = JSON.parse(createdTicket.body);
      assert.equal(createdBody.status, 'created');
      assert.equal(createdBody.mode, 'live');
      assert.equal(createdBody.ticketNumber, '88421');
      assert.equal(createdTicket.body.includes('person@example.com'), false);
      assert.equal(createdTicket.body.includes(TOKEN), false);
      assert.equal(createdTicket.body.includes(AGENT_KEY), false);
      assert.equal(createdTicket.body.includes('SECRET'), false);
      assert.equal(createdTicket.body.includes('department'), false);
      assert.equal(JSON.stringify(createdTicket.headers).includes(TOKEN), false);
      assert.equal(JSON.stringify(createdTicket.headers).includes(AGENT_KEY), false);
      const forwarded = supportRequests().at(-1);
      assert.equal(forwarded.method, 'POST');
      assert.equal(forwarded.authorization, `Bearer ${AGENT_KEY}`);
      assert.equal(forwarded.token, TOKEN);
      assert.equal(forwarded.cookie, undefined);
      assert.deepEqual(forwarded.body, {
        conversationId: session.conversationId,
        turnId: 'turn_support',
        attemptId: 'support_created',
        email: 'person@example.com',
        name: 'Ada',
        note: 'Please help',
      });
      const view = interpretSupportHttp(createdTicket.status, createdBody);
      assert.equal(view.kind, 'created');
      assert.equal(showsRealTicketNumber(view.receipt, true), true);
      assert.equal(supportStatusKey('created', view.receipt, true), 'support.realCreated');
      const stored = sanitizeAgentSession({
        status: 'active',
        server: true,
        support: {
          support_created: {
            ...view.receipt,
            email: 'person@example.com',
            name: 'Ada',
            note: 'Please help',
          },
        },
        integration: session.integration,
      });
      assert.equal(JSON.stringify(stored).includes('person@example.com'), false);
      assert.equal(JSON.stringify(stored).includes('Please help'), false);
      assert.equal(stored.support.support_created.ticketNumber, '88421');
      assert.equal(stored.support.support_created.mode, 'live');
      const exported = buildDebugExport({
        apiMode: 'agent',
        live: {
          conversationId: session.conversationId,
          apiMode: 'agent',
          upstream: 'real',
          repository: {
            messages: [
              {
                message: {
                  id: 'u1',
                  role: 'user',
                  content: [{type: 'text', text: 'How do I connect this board?'}],
                },
              },
            ],
          },
        },
      });
      assert.equal(JSON.stringify(exported).includes('person@example.com'), false);
      assert.equal(JSON.stringify(exported).includes('Please help'), false);
      assert.equal(exported.version, '0.4.6-wiki-ai-chat-poc');
      const restored = await request({
        port: started.port,
        method: 'GET',
        path: `/api/wiki-ai/agent/answer-actions?conversationId=${encodeURIComponent(session.conversationId)}&turnId=turn_support&attemptId=support_created`,
        headers: {Cookie: cookie},
      });
      assert.equal(restored.status, 200);
      const restoredBody = JSON.parse(restored.body);
      assert.equal(restoredBody.support.status, 'created');
      assert.equal(restoredBody.support.ticketNumber, '88421');
      assert.equal(restored.body.includes('person@example.com'), false);
      assert.equal(restored.body.includes(TOKEN), false);
      const plain = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_support', attemptId: 'support_created_plain', email: 'person@example.com'},
      });
      assert.equal(plain.status, 200);
      assert.equal(JSON.parse(plain.body).ticketNumber, '77531');
      assert.equal(showsRealTicketNumber(JSON.parse(plain.body), true), true);
      const noNumber = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_support', attemptId: 'support_created_nonum', email: 'person@example.com'},
      });
      assert.equal(noNumber.status, 200);
      assert.equal(JSON.parse(noNumber.body).status, 'created');
      assert.equal(JSON.parse(noNumber.body).ticketNumber, null);
      assert.equal(showsRealTicketNumber(JSON.parse(noNumber.body), true), false);
      assert.equal(supportStatusKey('created', JSON.parse(noNumber.body), true), 'support.realCreatedNoNumber');
      const submitting = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_submitting'),
      });
      assert.equal(submitting.status, 202);
      assert.equal(JSON.parse(submitting.body).status, 'submitting');
      assert.equal(interpretSupportHttp(submitting.status, JSON.parse(submitting.body)).kind, 'submitting');
      assert.equal(showsRealTicketNumber(JSON.parse(submitting.body), true), false);
      const polling = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_poll'),
      });
      assert.equal(polling.status, 202);
      const firstPoll = await request({
        port: started.port,
        method: 'GET',
        path: `/api/wiki-ai/agent/answer-actions?conversationId=${encodeURIComponent(session.conversationId)}&turnId=turn_support&attemptId=support_poll`,
        headers: {Cookie: cookie},
      });
      assert.equal(JSON.parse(firstPoll.body).support.status, 'submitting');
      const secondPoll = await request({
        port: started.port,
        method: 'GET',
        path: `/api/wiki-ai/agent/answer-actions?conversationId=${encodeURIComponent(session.conversationId)}&turnId=turn_support&attemptId=support_poll`,
        headers: {Cookie: cookie},
      });
      assert.equal(JSON.parse(secondPoll.body).support.status, 'created');
      assert.equal(JSON.parse(secondPoll.body).support.ticketNumber, '88421');
      assert.equal(secondPoll.body.includes('person@example.com'), false);
      const retryable = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_retryable'),
      });
      assert.equal(retryable.status, 503);
      assert.equal(JSON.parse(retryable.body).status, 'retryable');
      assert.equal(interpretSupportHttp(retryable.status, JSON.parse(retryable.body)).kind, 'retryable');
      assert.equal(showsRealTicketNumber(JSON.parse(retryable.body), true), false);
      assert.equal(retryable.body.includes('should-not-display') === false || JSON.parse(retryable.body).status !== 'created', true);
      const retried = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_retryable', {note: 'Changed note'}),
      });
      assert.equal(retried.status, 503);
      assert.equal(supportRequests().filter((item) => item.body && item.body.attemptId === 'support_retryable').length, 2);
      assert.equal(supportRequests().filter((item) => item.body && item.body.attemptId === 'support_retryable').at(-1).body.note, 'Changed note');
      const summary = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_summary'),
      });
      assert.equal(summary.status, 503);
      assert.equal(JSON.parse(summary.body).reason, 'summary_unavailable');
      assert.equal(interpretSupportHttp(summary.status, JSON.parse(summary.body)).kind, 'summary_unavailable');
      assert.equal(summary.body.includes('88421'), false);
      assert.equal(summary.body.includes('person@example.com'), false);
      const review = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_review'),
      });
      assert.equal(review.status, 200);
      assert.equal(JSON.parse(review.body).status, 'needs_review');
      assert.equal(JSON.parse(review.body).reference, 'ref_review');
      assert.equal(interpretSupportHttp(review.status, JSON.parse(review.body)).kind, 'needs_review');
      assert.equal(showsRealTicketNumber(JSON.parse(review.body), true), false);
      assert.equal(supportStatusKey('needs_review', JSON.parse(review.body), true).includes('real'), true);
      const conflict = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_conflict', {email: 'other@example.com'}),
      });
      assert.equal(conflict.status, 409);
      assert.equal(JSON.parse(conflict.body).error.code, 'support_conflict');
      assert.equal(conflict.body.includes('other@example.com'), false);
      assert.equal(conflict.body.includes('person@example.com'), false);
      assert.equal(conflict.body.includes(TOKEN), false);
      assert.equal(interpretSupportHttp(conflict.status, JSON.parse(conflict.body)).kind, 'conflict');
      const failed = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_fail'),
      });
      assert.equal(failed.status, 502);
      assert.equal(JSON.parse(failed.body).error.code, 'agent_upstream_error');
      assert.equal(Object.hasOwn(JSON.parse(failed.body), 'ticketNumber'), false);
      assert.equal(Object.hasOwn(JSON.parse(failed.body), 'status'), false);
      assert.equal(failed.body.includes('88421'), false);
      assert.equal(failed.body.includes(TOKEN), false);
      assert.equal(failed.body.includes(AGENT_KEY), false);
      assert.equal(failed.body.includes('person@example.com'), false);
      assert.equal(interpretSupportHttp(failed.status, JSON.parse(failed.body)).kind, 'failed');
      const empty = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_empty'),
      });
      assert.equal(empty.status, 502);
      assert.equal(JSON.parse(empty.body).error.code, 'agent_upstream_unexpected');
      assert.equal(Object.hasOwn(JSON.parse(empty.body), 'ticketNumber'), false);
      const down = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_down'),
      });
      assert.equal(down.status, 502);
      assert.equal(JSON.parse(down.body).error.code, 'agent_upstream_unreachable');
      assert.equal(down.body.includes('88421'), false);
      assert.equal(Object.hasOwn(JSON.parse(down.body), 'ticketNumber'), false);
      const beforeInvalid = supportRequests().length;
      const badEmail = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_bad_email', {email: 'not-an-email'}),
      });
      assert.equal(badEmail.status, 400);
      assert.equal(JSON.parse(badEmail.body).error.code, 'bad_email');
      assert.equal(badEmail.body.includes('not-an-email'), false);
      const longName = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_bad_name', {name: 'A'.repeat(101)}),
      });
      assert.equal(longName.status, 400);
      assert.equal(JSON.parse(longName.body).error.code, 'bad_name');
      const longNote = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_bad_note', {note: 'N'.repeat(2001)}),
      });
      assert.equal(longNote.status, 400);
      assert.equal(JSON.parse(longNote.body).error.code, 'bad_note');
      assert.equal(supportRequests().length, beforeInvalid);
      const other = await request({port: started.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      const beforeForeign = supportRequests().length;
      const foreign = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookieHeader(other)},
        body: ticketBody(session, 'support_foreign'),
      });
      assert.equal(foreign.status, 403);
      assert.equal(JSON.parse(foreign.body).error.code, 'session_unavailable');
      assert.equal(foreign.body.includes('person@example.com'), false);
      assert.equal(foreign.body.includes(TOKEN), false);
      assert.equal(supportRequests().length, beforeForeign);
      started.proxy.dropAgentSessions();
      const beforeMissing = supportRequests().length;
      const missing = await request({
        port: started.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: ticketBody(session, 'support_missing'),
      });
      assert.equal(missing.status, 403);
      assert.equal(JSON.parse(missing.body).error.code, 'session_unavailable');
      assert.equal(supportRequests().length, beforeMissing);
    } finally {
      await close(started.proxy);
      fs.rmSync(started.file, {force: true});
    }

    const mocked = await startAgentProxy(
      {enabled: false, upstreamUrl, apiKey: AGENT_KEY, supportEnabled: true},
      {WIKI_AI_AGENT_SUPPORT_ENABLED: '1', WIKI_AI_AGENT_FEEDBACK_ENABLED: '1'},
    );
    try {
      const beforeMock = requests.length;
      const created = await request({port: mocked.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      const session = JSON.parse(created.body);
      assert.equal(session.integration.upstream, 'mock');
      assert.equal(session.integration.supportWrite, true);
      assert.equal(session.integration.feedbackWrite, true);
      const cookie = cookieHeader(created);
      const chat = await request({
        port: mocked.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId: 'turn_mock_support', message: 'Hello'},
      });
      assert.equal(chat.status, 200);
      const answer = chat.body
        .trim()
        .split('\n')
        .map((line) => JSON.parse(line))
        .find((line) => line.type === 'result').result;
      const ticket = await request({
        port: mocked.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/support-tickets',
        headers: {Cookie: cookie},
        body: {
          conversationId: session.conversationId,
          turnId: answer.turnId,
          attemptId: answer.attemptId,
          email: 'person@example.com',
          name: 'Ada',
          note: 'Mock note',
        },
      });
      assert.equal(ticket.status, 200);
      assert.equal(JSON.parse(ticket.body).status, 'created');
      assert.equal(JSON.parse(ticket.body).mode, 'simulated');
      assert.equal(JSON.parse(ticket.body).ticketNumber, '102486');
      assert.equal(ticket.body.includes('person@example.com'), false);
      assert.equal(showsRealTicketNumber(JSON.parse(ticket.body), false), false);
      assert.equal(supportStatusKey('created', JSON.parse(ticket.body), false), 'support.created');
      const feedback = await request({
        port: mocked.port,
        method: 'POST',
        path: '/api/wiki-ai/agent/feedback',
        headers: {Cookie: cookie},
        body: {
          conversationId: session.conversationId,
          turnId: answer.turnId,
          attemptId: answer.attemptId,
          rating: 'like',
        },
      });
      assert.equal(feedback.status, 200);
      assert.equal(JSON.parse(feedback.body).rating, 'like');
      assert.equal(requests.slice(beforeMock).some((item) => item.path === '/api/v1/support-tickets'), false);
      assert.equal(requests.slice(beforeMock).some((item) => item.path === '/api/v1/feedback'), false);
    } finally {
      await close(mocked.proxy);
      fs.rmSync(mocked.file, {force: true});
    }
  });

  it('waits longer for support tickets and treats an upstream timeout as uncertain', async () => {
    assert.equal(JSON_TIMEOUT_MS, 30000);
    assert.equal(SUPPORT_TIMEOUT_MS >= 24000 + 30000, true);
    assert.equal(SUPPORT_TIMEOUT_MS > JSON_TIMEOUT_MS, true);
    const before = requests.filter((item) => item.body && item.body.attemptId === 'support_hang').length;
    const timedOut = await requestAgentSupport(
      {upstreamUrl: `http://127.0.0.1:${upstreamPort}`, apiKey: AGENT_KEY},
      {
        conversationId: 'conv_timeout',
        turnId: 'turn_timeout',
        attemptId: 'support_hang',
        email: 'person@example.com',
        name: 'Ada',
        note: 'Please help',
        token: TOKEN,
        timeout: 200,
      },
    );
    assert.equal(timedOut.status, 504);
    assert.equal(timedOut.body.error.code, 'agent_upstream_timeout');
    assert.equal(timedOut.body.error.message.includes('person@example.com'), false);
    assert.equal(timedOut.body.error.message.includes(TOKEN), false);
    assert.equal(timedOut.body.error.message.includes(AGENT_KEY), false);
    const view = interpretSupportHttp(timedOut.status, timedOut.body);
    assert.equal(view.kind, 'failed');
    assert.equal(view.uncertain, true);
    assert.equal(view.receipt, null);
    assert.equal(chooseSupportView(view, {support: null}).kind, 'submitting');
    const hung = requests.filter((item) => item.body && item.body.attemptId === 'support_hang');
    assert.equal(hung.length - before, 1);
    assert.equal(hung.at(-1).body.email, 'person@example.com');
  });

  it('stops the upstream chat when the browser disconnects', async () => {
    const started = await startAgentProxy({
      enabled: true,
      upstreamUrl: `http://127.0.0.1:${upstreamPort}`,
      apiKey: AGENT_KEY,
    });
    try {
      const created = await request({port: started.port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
      const cookie = cookieHeader(created);
      const session = JSON.parse(created.body);
      const beforeCount = requests.length;
      await new Promise((resolve, reject) => {
        const payload = JSON.stringify({
          conversationId: session.conversationId,
          turnId: 'turn_hold',
          message: 'hold',
        });
        const req = http.request(
          {
            hostname: '127.0.0.1',
            port: started.port,
            path: '/api/wiki-ai/agent/chat',
            method: 'POST',
            agent: false,
            headers: {
              Origin: 'http://127.0.0.1:3000',
              Cookie: cookie,
              'Content-Type': 'application/json',
              'Content-Length': Buffer.byteLength(payload),
            },
          },
          (res) => {
            res.once('data', () => req.destroy());
            res.on('error', () => {});
            res.on('close', () => resolve());
          },
        );
        req.on('error', () => resolve());
        req.end(payload);
        setTimeout(() => reject(new Error('abort timed out')), 2000);
      });
      const record = requests[beforeCount];
      const startedAt = Date.now();
      while (record && !record.closedEarly && Date.now() - startedAt < 1500) {
        await new Promise((resolve) => setTimeout(resolve, 20));
      }
      assert.equal(record.closedEarly, true);
      assert.equal(record.path, '/api/v1/chat');
    } finally {
      if (releaseHold) {
        releaseHold();
      }
      await close(started.proxy);
      fs.rmSync(started.file, {force: true});
    }
  });
});
