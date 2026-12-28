import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {createRequire} from 'node:module';
import {after, before, describe, it} from 'node:test';
import {fileURLToPath} from 'node:url';
import {NdjsonStreamParser} from '../../../src/components/WikiAI/api/ndjson.mjs';
import {LOCALES, translate} from '../../../src/components/WikiAI/i18n.mjs';
import {shouldShowSupportEmailNotice, shouldShowSupportFollowUp} from '../../../src/components/WikiAI/api/supportTicket.mjs';
import {
  VISITOR_HEADER as CLIENT_VISITOR_HEADER,
  clearVisitorToken,
  readVisitorToken,
  visitorRequestOptions,
  writeVisitorToken,
} from '../../../src/components/WikiAI/api/visitorCredential.mjs';

const require = createRequire(import.meta.url);
const {DatabaseSync} = require('node:sqlite');
const {assertBindableHost, loadGatewayConfig, startGateway, VISITOR_HEADER} = require('../gateway.cjs');
const {SUGGESTED_LIMITS, composePolicy} = require('../gatewayPolicy.cjs');
const {signVisitorToken} = require('../visitorToken.cjs');

const AGENT_KEY = 'gateway-test-agent-key';
const CONV_TOKEN = 'gateway-test-conversation-token';
const SECRET = 'test-visitor-secret-0123456789abcdef';
const EXAMPLE = fileURLToPath(new URL('../gateway.config.example.json', import.meta.url));
const logs = [];
const originalLog = console.log;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function listen(server) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server.address().port));
  });
}

function close(server) {
  return new Promise((resolve) => {
    if (!server || !server.listening) {
      resolve();
      return;
    }
    server.close(() => resolve());
  });
}

function startFake() {
  const hits = {chat: 0, support: 0, feedback: 0, sessions: 0};
  const seen = {authorization: '', token: '', chats: []};
  const withModel = (result, body) => {
    if (body && (body.model === 'default' || body.model === 'flash' || body.model === 'pro')) {
      result.model = body.model;
      result.modelId = 'internal-model-should-not-leak';
      result.provider = 'internal-provider';
    }
    return result;
  };
  let sessions = 0;
  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      let body = {};
      if (raw) {
        try {
          body = JSON.parse(raw);
        } catch {
          body = {};
        }
      }
      const url = req.url || '';
      const pathOnly = url.split('?')[0];
      if (req.method === 'GET' && pathOnly === '/api/v1/load') {
        res.writeHead(404, {'Content-Type': 'application/json'});
        res.end('{}');
        return;
      }
      if (req.method === 'GET' && pathOnly === '/healthz') {
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({status: 'ok'}));
        return;
      }
      if (url.startsWith('/api/v1/sessions')) {
        sessions += 1;
        hits.sessions += 1;
        seen.authorization = String(req.headers.authorization || '');
        const conversationId = `conv_gw_${sessions}`;
        res.writeHead(201, {'Content-Type': 'application/json', 'X-Wiki-Conversation-Token': CONV_TOKEN});
        res.end(JSON.stringify({conversationId, conversationToken: CONV_TOKEN, expiresAt: '2099-01-01T00:00:00.000Z'}));
        return;
      }
      seen.authorization = String(req.headers.authorization || '');
      seen.token = String(req.headers['x-wiki-conversation-token'] || '');
      if (seen.authorization !== `Bearer ${AGENT_KEY}` || seen.token !== CONV_TOKEN) {
        res.writeHead(403, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({error: 'denied', apiKey: AGENT_KEY, conversationToken: CONV_TOKEN}));
        return;
      }
      if (url.startsWith('/api/v1/chat')) {
        hits.chat += 1;
        seen.chats.push({
          conversationId: body.conversationId,
          turnId: body.turnId,
          message: body.message,
          model: body.model,
        });
        const conversationId = body.conversationId;
        const turnId = body.turnId;
        if (body.message === 'fail') {
          res.writeHead(500, {'Content-Type': 'application/json'});
          res.end(JSON.stringify({error: 'nope', apiKey: AGENT_KEY, conversationToken: CONV_TOKEN}));
          return;
        }
        if (body.message === 'hold') {
          res.writeHead(200, {'Content-Type': 'application/x-ndjson'});
          res.write(`${JSON.stringify({type: 'answer_delta', delta: '...'})}\n`);
          const stopHold = () => {
            if (!res.writableEnded) {
              res.end();
            }
          };
          req.socket.on('close', stopHold);
          req.on('aborted', stopHold);
          return;
        }
        if (body.message === 'cut') {
          res.writeHead(200, {'Content-Type': 'application/x-ndjson'});
          res.write(`${JSON.stringify({type: 'answer_delta', delta: 'partial'})}\n`);
          res.destroy();
          return;
        }
        if (body.message === 'activity') {
          res.writeHead(200, {'Content-Type': 'application/x-ndjson'});
          const lines = [
            {type: 'trace', secret: CONV_TOKEN, plan: 'hidden-plan'},
            {
              type: 'activity',
              step: 'understand',
              label: 'Understanding your question',
              description: 'I am identifying what you need help with.',
              elapsedMs: 29,
              plan: 'hidden-plan',
            },
            {type: 'activity', step: 'understand', label: 'Understanding your question', elapsedMs: 30},
            {type: 'activity', step: 'tool', label: 'Hidden tool', elapsedMs: 31, trace: 'internal'},
            {type: 'activity', step: 'docs', label: 'Finding relevant information', elapsedMs: -5},
            {type: 'activity', step: 'docs', label: 'Finding relevant information', elapsedMs: 4897},
            {type: 'activity', step: 'verify', label: 'Checking the details', elapsedMs: 6325},
            {type: 'answer_delta', delta: 'Hello'},
            {
              type: 'result',
              result: withModel({
                conversationId,
                turnId,
                attemptId: `attempt_${turnId}`,
                reply: {text: 'Guide', sources: [{url: 'https://wiki.seeedstudio.com/'}]},
                actions: {feedbackAvailable: true, supportAvailable: true},
                plan: 'hidden-plan',
                activity: [
                  {
                    step: 'understand',
                    label: 'Understanding your question',
                    description: 'I am identifying what you need help with.',
                    elapsedMs: 29,
                    plan: 'hidden-plan',
                  },
                  {step: 'understand', label: 'dup', elapsedMs: 1},
                  {step: 'docs', label: 'Finding relevant information', elapsedMs: 4897},
                  {step: 'verify', label: 'Checking the details', elapsedMs: 6325},
                  {step: 'write', label: 'Writing your answer', description: 'I am writing.', elapsedMs: 27221},
                  {step: 'unknown', label: 'nope', elapsedMs: 1},
                ],
              }, body),
            },
          ];
          for (const line of lines) {
            res.write(`${JSON.stringify(line)}\n`);
          }
          res.end();
          return;
        }
        if (body.message === 'legacy-knowledge') {
          const legacySources = [
            {
              id: 'E1',
              title: 'XIAO guide',
              url: 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/',
              needId: 'n-wiki',
              provenance: {path: '/srv/private/wiki.md', url: 'https://secret.internal/wiki.md'},
            },
            {
              id: 'E2',
              title: 'Agent knowledge · legacy',
              source: 'Agent knowledge · legacy',
              url: null,
              needId: 'n1',
              provenance: {path: '/srv/private/legacy.pdf', url: 'https://secret.internal/legacy.pdf'},
            },
            {
              id: 'E11',
              title: 'internal-legacy-title',
              source: 'Agent knowledge · legacy',
              url: null,
              needId: 'n11',
              provenance: {path: 'D:\\secret\\legacy'},
            },
            {id: 'E3', title: 'plain-agent', source: 'Agent knowledge', url: null, needId: 'n3'},
            {id: 'E4', title: '/opt/secret/other', source: 'Other unknown', url: null, needId: 'n4'},
          ];
          res.writeHead(200, {'Content-Type': 'application/x-ndjson'});
          res.end(
            `${JSON.stringify({
              type: 'result',
              result: withModel({
                conversationId,
                turnId,
                attemptId: `attempt_${turnId}`,
                reply: {text: 'See [E1], [E2][E11].', sources: legacySources},
                actions: {feedbackAvailable: true, supportAvailable: true},
              }, body),
            })}\n`,
          );
          return;
        }
        res.writeHead(200, {'Content-Type': 'application/x-ndjson'});
        res.write(`${JSON.stringify({type: 'trace', apiKey: AGENT_KEY, conversationToken: CONV_TOKEN})}\n`);
        res.write(`${JSON.stringify({type: 'answer_delta', delta: 'Hello'})}\n`);
        setTimeout(() => {
          if (res.writableEnded) {
            return;
          }
          res.write(
            `${JSON.stringify({
              type: 'result',
              result: withModel({
                conversationId,
                turnId,
                attemptId: `attempt_${turnId}`,
                reply: {text: 'Guide', sources: [{url: 'https://wiki.seeedstudio.com/'}]},
                actions: {feedbackAvailable: true, supportAvailable: true},
              }, body),
            })}\n`,
          );
          res.end();
        }, 150);
        return;
      }
      if (url.startsWith('/api/v1/feedback')) {
        hits.feedback += 1;
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({rating: body.rating, conversationToken: CONV_TOKEN, apiKey: AGENT_KEY}));
        return;
      }
      if (url.startsWith('/api/v1/support-tickets')) {
        hits.support += 1;
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(
          JSON.stringify({
            status: 'created',
            ticketNumber: '88421',
            reference: 'ref_gw',
            email: body.email,
            conversationToken: CONV_TOKEN,
            apiKey: AGENT_KEY,
          }),
        );
        return;
      }
      res.writeHead(404);
      res.end('{}');
    });
  });
  return listen(server).then((port) => ({server, port, hits, seen}));
}

function policyFor(extra = {}, limits = SUGGESTED_LIMITS) {
  return composePolicy(
    {
      open: true,
      emergencyClosed: false,
      supportEmailNotice: false,
      trustedProxies: ['127.0.0.1'],
      clientIpHeader: 'X-Client-Ip',
      countryHeader: 'X-Client-Country',
      countryAllow: ['CN', 'US'],
      allowedOrigins: ['https://wiki.seeedstudio.com', 'http://127.0.0.1:3000'],
      limits,
      ...extra,
    },
    {
      visitorSecret: SECRET,
      agentReady: true,
      upstreamLoopback: true,
      listenHost: '127.0.0.1',
    },
  );
}

async function boot(extra = {}, limits = SUGGESTED_LIMITS) {
  const fake = await startFake();
  const stateFile = path.join(os.tmpdir(), `wiki-ai-gw-${process.pid}-${Math.random().toString(16).slice(2)}.json`);
  const server = await startGateway(
    {
      listenHost: '127.0.0.1',
      listenPort: 0,
      stateFile,
      allowedHosts: ['omega-agent.seeed.cc'],
      visitorSecret: SECRET,
      visitorTtlMs: 30 * 24 * 60 * 60 * 1000,
      agent: {
        mode: 'real',
        ready: true,
        upstreamUrl: `http://127.0.0.1:${fake.port}`,
        apiKey: AGENT_KEY,
        feedbackWrite: extra.feedbackWrite !== false,
        supportWrite: extra.supportWrite !== false,
      },
      policy: policyFor(extra.policy || {}, limits),
    },
    {host: '127.0.0.1', port: 0},
  );
  return {server, fake, stateFile, port: server.address().port};
}

function stateDbPath(stateFile) {
  return stateFile.endsWith('.json') ? `${stateFile.slice(0, -'.json'.length)}.sqlite` : `${stateFile}.sqlite`;
}

function closeStore(server) {
  if (server && server.store && typeof server.store.close === 'function') {
    server.store.close();
    server.store = null;
  }
}

async function stopGateway(server) {
  closeStore(server);
  await close(server);
}

function removeGatewayState(stateFile) {
  if (!stateFile) {
    return;
  }
  const dbPath = stateDbPath(stateFile);
  for (const file of [stateFile, dbPath, `${dbPath}-wal`, `${dbPath}-shm`]) {
    fs.rmSync(file, {force: true});
  }
  let names = [];
  try {
    names = fs.readdirSync(path.dirname(stateFile));
  } catch {
    names = [];
  }
  const base = path.basename(stateFile);
  for (const name of names) {
    if (name.startsWith(`${base}.migrated-`)) {
      fs.rmSync(path.join(path.dirname(stateFile), name), {force: true});
    }
  }
}

function readGatewayState(stateFile) {
  const db = new DatabaseSync(stateDbPath(stateFile), {readOnly: true});
  try {
    return {
      sessions: db.prepare('SELECT visitor_id, conversation_id, token, completed FROM sessions').all(),
      visitors: db.prepare('SELECT id, exp FROM visitors').all(),
      buckets: db.prepare('SELECT key, count FROM buckets').all(),
    };
  } finally {
    db.close();
  }
}

async function closeStack(stack) {
  if (!stack) {
    return;
  }
  await stopGateway(stack.server);
  await close(stack.fake && stack.fake.server);
  removeGatewayState(stack.stateFile);
}

let ipSeq = 20;
function nextIp() {
  ipSeq += 1;
  return `203.0.113.${ipSeq}`;
}

function request({port, method = 'GET', requestPath = '/', headers = {}, body = null, ip, country = 'CN', token = ''}) {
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
          Origin: 'https://wiki.seeedstudio.com',
          'X-Client-Ip': ip,
          'X-Client-Country': country,
          ...(token ? {[VISITOR_HEADER]: token} : {}),
          ...(payload ? {'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload)} : {}),
          ...headers,
        },
      },
      (res) => {
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => {
          resolve({status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks).toString('utf8')});
        });
      },
    );
    req.on('error', reject);
    req.end(payload || undefined);
  });
}

function events(body) {
  return body
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

function quotaFrom(body) {
  const found = events(body).find((event) => event.type === 'quota');
  return found ? found.quota : null;
}

async function createSession(stack, ip, headers = {}) {
  return request({
    port: stack.port,
    method: 'POST',
    requestPath: '/api/wiki-ai/agent/sessions',
    body: {},
    ip,
    headers,
  });
}

async function chat(stack, {token, conversationId, turnId, message, ip, model}) {
  const started = Date.now();
  const body = {conversationId, turnId, message};
  if (model !== undefined) {
    body.model = model;
  }
  while (Date.now() - started < 4000) {
    const response = await request({
      port: stack.port,
      method: 'POST',
      requestPath: '/api/wiki-ai/agent/chat',
      token,
      ip,
      body,
    });
    let code = '';
    try {
      code = JSON.parse(response.body).error.code;
    } catch {
      code = '';
    }
    if (response.status === 429 && code === 'busy') {
      await delay(25);
      continue;
    }
    return response;
  }
  throw new Error('chat stayed busy');
}

describe('production gateway', {concurrency: false}, () => {
  let stack;

  before(async () => {
    console.log = (...args) => {
      logs.push(args.map((item) => String(item)).join(' '));
      originalLog(...args);
    };
    stack = await boot();
  });

  after(async () => {
    console.log = originalLog;
    await closeStack(stack);
  });

  it('publishes a health check without secrets and hides development routes', async () => {
    const health = await request({port: stack.port, requestPath: '/healthz', ip: nextIp()});
    assert.equal(health.status, 200);
    const healthBody = JSON.parse(health.body);
    assert.equal(healthBody.ok, true);
    assert.equal(healthBody.ready, true);
    assert.equal(healthBody.open, true);
    assert.equal(healthBody.upstream, 'ok');
    assert.equal(typeof healthBody.inflight, 'number');
    assert.equal(typeof healthBody.queued, 'number');
    assert.equal(health.headers['cache-control'], 'private, no-store');
    assert.equal(health.headers['cdn-cache-control'], 'no-store');
    assert.equal(health.headers['surrogate-control'], 'no-store');
    assert.equal(health.body.includes(AGENT_KEY), false);
    assert.equal(health.body.includes(CONV_TOKEN), false);
    assert.equal(health.body.includes('192.168'), false);
    assert.equal(health.body.includes('127.0.0.1'), false);
    for (const requestPath of ['/health', '/api/wiki-ai/chat', '/api/wiki-ai/debug', '/api/wiki-ai/agent/trace']) {
      const hidden = await request({port: stack.port, requestPath, ip: nextIp()});
      assert.equal(hidden.status, 404);
    }
    const preflight = await request({
      port: stack.port,
      method: 'OPTIONS',
      requestPath: '/api/wiki-ai/agent/chat',
      ip: nextIp(),
      headers: {'Access-Control-Request-Headers': VISITOR_HEADER},
    });
    assert.equal(preflight.status, 204);
    assert.equal(preflight.headers['cache-control'], 'private, no-store');
    assert.equal(preflight.headers['cdn-cache-control'], 'no-store');
    assert.equal(preflight.headers['access-control-allow-origin'], 'https://wiki.seeedstudio.com');
    assert.match(preflight.headers['access-control-allow-headers'], new RegExp(VISITOR_HEADER, 'i'));
    assert.equal(preflight.headers['access-control-allow-credentials'], undefined);
    const foreign = await request({
      port: stack.port,
      method: 'POST',
      requestPath: '/api/wiki-ai/agent/sessions',
      ip: nextIp(),
      headers: {Origin: 'https://evil.example'},
      body: {},
    });
    assert.equal(foreign.status, 403);
    const badHost = await request({
      port: stack.port,
      requestPath: '/healthz',
      ip: nextIp(),
      headers: {Host: 'evil.test'},
    });
    assert.equal(badHost.status, 403);
  });

  it('stays closed unless a trusted proxy supplies an allowed country', async () => {
    const missing = await request({
      port: stack.port,
      requestPath: '/api/wiki-ai/availability',
      ip: nextIp(),
      country: '',
      headers: {'Accept-Language': 'zh-CN', 'CF-IPCountry': 'US'},
    });
    assert.deepEqual(JSON.parse(missing.body), {enabled: false, state: 'closed'});
    const blocked = await request({
      port: stack.port,
      requestPath: '/api/wiki-ai/availability',
      ip: nextIp(),
      country: 'JP',
    });
    assert.deepEqual(JSON.parse(blocked.body), {enabled: false, state: 'closed'});
    const open = await request({
      port: stack.port,
      requestPath: '/api/wiki-ai/availability',
      ip: nextIp(),
      country: 'cn',
    });
    assert.deepEqual(JSON.parse(open.body), {enabled: true, state: 'open', waitSeconds: 0, supportEmailNotice: false});
    assert.equal(open.headers['cache-control'], 'private, max-age=15');
    assert.equal(open.headers['cdn-cache-control'], 'no-store');
    assert.equal(open.headers['surrogate-control'], 'no-store');
    const closedChat = await request({
      port: stack.port,
      method: 'POST',
      requestPath: '/api/wiki-ai/agent/chat',
      ip: nextIp(),
      country: 'JP',
      body: {conversationId: 'conv_x', turnId: 'turn_x', message: 'Hi'},
    });
    assert.equal(closedChat.status, 403);
    assert.equal(JSON.parse(closedChat.body).error.code, 'closed');
  });

  it('does not trust forwarded country or client IP from an untrusted peer', async () => {
    const isolated = await boot({policy: {trustedProxies: ['192.0.2.10']}});
    try {
      const spoofed = await request({
        port: isolated.port,
        requestPath: '/api/wiki-ai/availability',
        ip: '198.51.100.20',
        country: 'CN',
      });
      assert.deepEqual(JSON.parse(spoofed.body), {enabled: false, state: 'closed'});
      const chatResponse = await request({
        port: isolated.port,
        method: 'POST',
        requestPath: '/api/wiki-ai/agent/sessions',
        ip: '198.51.100.21',
        country: 'US',
        body: {},
      });
      assert.equal(chatResponse.status, 403);
      assert.equal(chatResponse.body.includes('198.51.100.21'), false);
    } finally {
      await closeStack(isolated);
    }
  });

  it('issues a header credential, isolates visitors, and does not use cookies', async () => {
    const ip = nextIp();
    const created = await createSession(stack, ip);
    assert.equal(created.status, 201);
    assert.equal(created.headers['set-cookie'], undefined);
    assert.equal(created.headers['access-control-allow-credentials'], undefined);
    const token = created.headers['x-wiki-ai-visitor'];
    assert.match(token, /^wvv1\./);
    assert.equal(created.body.includes(token), false);
    assert.equal(created.body.includes(CONV_TOKEN), false);
    assert.equal(created.body.includes(AGENT_KEY), false);
    const session = JSON.parse(created.body);
    assert.deepEqual(session.quota, {limit: 5, used: 0, remaining: 5, exhausted: false});
    assert.equal(session.integration.upstream, 'real');
    const cookieOnly = await request({
      port: stack.port,
      method: 'POST',
      requestPath: '/api/wiki-ai/agent/chat',
      ip,
      headers: {Cookie: `wiki_ai_visitor=vis_${'ab'.repeat(16)}`},
      body: {conversationId: session.conversationId, turnId: 'turn_cookie', message: 'Hello'},
    });
    assert.equal(cookieOnly.status, 401);
    const other = await createSession(stack, nextIp());
    const otherToken = other.headers['x-wiki-ai-visitor'];
    const crossed = await chat(stack, {
      token: otherToken,
      conversationId: session.conversationId,
      turnId: 'turn_cross',
      message: 'Hello',
      ip: nextIp(),
    });
    assert.equal(crossed.status, 403);
    assert.equal(crossed.body.includes(CONV_TOKEN), false);
    const query = await request({
      port: stack.port,
      method: 'POST',
      requestPath: '/api/wiki-ai/agent/chat?token=LEAKEDQUERYTOKEN',
      ip,
      body: {conversationId: session.conversationId, turnId: 'turn_query', message: 'Hello'},
    });
    assert.equal(query.status, 401);
    assert.equal(logs.join('\n').includes('LEAKEDQUERYTOKEN'), false);
    assert.equal(logs.join('\n').includes(token), false);
  });

  it('counts five completed answers, ignores failed or cancelled turns, and still allows feedback', async () => {
    const ip = nextIp();
    const created = await createSession(stack, ip);
    const token = created.headers['x-wiki-ai-visitor'];
    const conversationId = JSON.parse(created.body).conversationId;
    const failed = await chat(stack, {token, conversationId, turnId: 'turn_fail', message: 'fail', ip});
    assert.equal(failed.status, 502);
    assert.equal(failed.body.includes(AGENT_KEY), false);
    const cut = await chat(stack, {token, conversationId, turnId: 'turn_cut', message: 'cut', ip});
    assert.equal(cut.body.includes(CONV_TOKEN), false);
    const held = await new Promise((resolve, reject) => {
      const payload = JSON.stringify({conversationId, turnId: 'turn_hold', message: 'hold'});
      const req = http.request(
        {
          hostname: '127.0.0.1',
          port: stack.port,
          path: '/api/wiki-ai/agent/chat',
          method: 'POST',
          agent: false,
          headers: {
            Origin: 'https://wiki.seeedstudio.com',
            'X-Client-Ip': ip,
            'X-Client-Country': 'CN',
            [VISITOR_HEADER]: token,
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(payload),
          },
        },
        (res) => {
          res.once('data', () => {
            req.destroy();
            resolve(res.statusCode);
          });
        },
      );
      req.on('error', () => resolve(0));
      req.end(payload);
      setTimeout(() => reject(new Error('hold timed out')), 3000);
    });
    assert.equal(held === 200 || held === 0, true);
    const first = await chat(stack, {token, conversationId, turnId: 'turn_1', message: 'Hello', ip});
    assert.equal(first.status, 200);
    assert.match(first.headers['content-type'], /application\/x-ndjson/);
    assert.equal(first.headers['cache-control'], 'private, no-store, no-cache, no-transform');
    assert.equal(first.headers['x-accel-buffering'], 'no');
    assert.equal(first.headers['cdn-cache-control'], 'no-store');
    assert.equal(first.headers['surrogate-control'], 'no-store');
    const firstEvents = events(first.body);
    assert.deepEqual(
      firstEvents.map((event) => event.type),
      ['answer_delta', 'quota', 'result'],
    );
    assert.equal(first.body.includes(AGENT_KEY), false);
    assert.equal(first.body.includes(CONV_TOKEN), false);
    assert.deepEqual(quotaFrom(first.body), {limit: 5, used: 1, remaining: 4, exhausted: false});
    assert.equal(stack.fake.seen.authorization, `Bearer ${AGENT_KEY}`);
    assert.equal(stack.fake.seen.token, CONV_TOKEN);
    const replay = await chat(stack, {token, conversationId, turnId: 'turn_1', message: 'Hello', ip});
    assert.equal(replay.status, 200);
    assert.equal(quotaFrom(replay.body).used, 1);
    for (let count = 2; count <= 5; count += 1) {
      const done = await chat(stack, {token, conversationId, turnId: `turn_${count}`, message: 'Hello', ip});
      assert.equal(done.status, 200);
      assert.equal(quotaFrom(done.body).used, count);
    }
    const again = await chat(stack, {token, conversationId, turnId: 'turn_1', message: 'Hello', ip});
    assert.equal(again.status, 200);
    assert.equal(quotaFrom(again.body).used, 5);
    const blocked = await chat(stack, {token, conversationId, turnId: 'turn_6', message: 'Hello', ip});
    assert.equal(blocked.status, 429);
    assert.equal(JSON.parse(blocked.body).error.code, 'quota_exhausted');
    assert.equal(JSON.parse(blocked.body).quota.exhausted, true);
    const chatsBefore = stack.fake.hits.chat;
    const blockedAgain = await chat(stack, {token, conversationId, turnId: 'turn_7', message: 'Hello', ip});
    assert.equal(blockedAgain.status, 429);
    assert.equal(stack.fake.hits.chat, chatsBefore);
    const feedback = await request({
      port: stack.port,
      method: 'POST',
      requestPath: '/api/wiki-ai/agent/feedback',
      token,
      ip,
      body: {conversationId, turnId: 'turn_5', attemptId: 'attempt_turn_5', rating: 'like'},
    });
    assert.equal(feedback.status, 200);
    assert.equal(JSON.parse(feedback.body).rating, 'like');
    assert.equal(feedback.body.includes(AGENT_KEY), false);
    const support = await request({
      port: stack.port,
      method: 'POST',
      requestPath: '/api/wiki-ai/agent/support-tickets',
      token,
      ip,
      body: {
        conversationId,
        turnId: 'turn_5',
        attemptId: 'attempt_turn_5',
        email: 'person@example.com',
        name: 'Ada',
        note: 'Need a cable',
      },
    });
    assert.equal(support.status, 200);
    assert.equal(JSON.parse(support.body).ticketNumber, '88421');
    assert.equal(support.body.includes('person@example.com'), false);
    assert.equal(support.body.includes(CONV_TOKEN), false);
    assert.equal(logs.join('\n').includes('person@example.com'), false);
    assert.equal(logs.join('\n').includes(CONV_TOKEN), false);
    assert.equal(logs.join('\n').includes(AGENT_KEY), false);
    const fresh = await createSession(stack, ip, {[VISITOR_HEADER]: token});
    assert.equal(fresh.status, 201);
    const freshId = JSON.parse(fresh.body).conversationId;
    const renewed = await chat(stack, {token, conversationId: freshId, turnId: 'turn_new', message: 'Hello', ip});
    assert.equal(renewed.status, 200);
    assert.equal(quotaFrom(renewed.body).used, 1);
  });

  it('counts five activity answers once and does not forward internal activity fields', async () => {
    const ip = nextIp();
    const created = await createSession(stack, ip);
    const token = created.headers['x-wiki-ai-visitor'];
    const conversationId = JSON.parse(created.body).conversationId;
    for (let count = 1; count <= 5; count += 1) {
      const done = await chat(stack, {token, conversationId, turnId: `turn_activity_${count}`, message: 'activity', ip});
      assert.equal(done.status, 200);
      assert.equal(done.body.includes(AGENT_KEY), false);
      assert.equal(done.body.includes(CONV_TOKEN), false);
      assert.equal(done.body.includes('hidden-plan'), false);
      assert.equal(done.body.includes('trace'), false);
      assert.equal(done.body.includes('internal'), false);
      const parsed = events(done.body);
      assert.deepEqual(
        parsed.filter((event) => event.type === 'activity').map((event) => event.step),
        ['understand', 'docs', 'verify'],
      );
      assert.equal(parsed.filter((event) => event.type === 'quota').length, 1);
      const result = parsed.find((event) => event.type === 'result').result;
      assert.deepEqual(
        result.activity.map((item) => item.step),
        ['understand', 'docs', 'verify', 'write'],
      );
      assert.equal(Object.hasOwn(result, 'plan'), false);
      assert.equal(Object.hasOwn(result.activity[0], 'plan'), false);
      assert.equal(result.activity[3].elapsedMs, 27221);
      assert.equal(quotaFrom(done.body).used, count);
    }
    const blocked = await chat(stack, {token, conversationId, turnId: 'turn_activity_6', message: 'activity', ip});
    assert.equal(blocked.status, 429);
    assert.equal(JSON.parse(blocked.body).error.code, 'quota_exhausted');
    assert.equal(JSON.parse(blocked.body).quota.used, 5);
  });

  it('rejects a sixth distinct turn while another turn is still reserved', async () => {
    const limits = {...SUGGESTED_LIMITS, visitorChatConcurrency: 2};
    const isolated = await boot({}, limits);
    try {
      const ip = nextIp();
      const created = await createSession(isolated, ip);
      const token = created.headers['x-wiki-ai-visitor'];
      const conversationId = JSON.parse(created.body).conversationId;
      for (let count = 1; count <= 4; count += 1) {
        const done = await chat(isolated, {token, conversationId, turnId: `turn_p${count}`, message: 'Hello', ip});
        assert.equal(done.status, 200);
      }
      const payload = JSON.stringify({conversationId, turnId: 'turn_hold', message: 'hold'});
      const blocked = await new Promise((resolve, reject) => {
        const req = http.request(
          {
            hostname: '127.0.0.1',
            port: isolated.port,
            path: '/api/wiki-ai/agent/chat',
            method: 'POST',
            agent: false,
            headers: {
              Origin: 'https://wiki.seeedstudio.com',
              'X-Client-Ip': ip,
              'X-Client-Country': 'CN',
              [VISITOR_HEADER]: token,
              'Content-Type': 'application/json',
              'Content-Length': Buffer.byteLength(payload),
            },
          },
          (res) => {
            res.once('data', async () => {
              const sixth = await chat(isolated, {
                token,
                conversationId,
                turnId: 'turn_sixth',
                message: 'Hello',
                ip,
              });
              req.destroy();
              resolve(sixth);
            });
          },
        );
        req.on('error', () => {});
        req.end(payload);
        setTimeout(() => {
          req.destroy();
          reject(new Error('reserved turn timed out'));
        }, 3000);
      });
      assert.equal(blocked.status, 429);
      assert.equal(JSON.parse(blocked.body).error.code, 'quota_exhausted');
      let released;
      const started = Date.now();
      while (Date.now() - started < 2000) {
        released = await request({
          port: isolated.port,
          method: 'POST',
          requestPath: '/api/wiki-ai/agent/chat',
          token,
          ip,
          body: {conversationId, turnId: 'turn_sixth', message: 'Hello'},
        });
        if (released.status === 200) {
          break;
        }
        await delay(40);
      }
      assert.equal(released.status, 200);
      assert.equal(quotaFrom(released.body).used, 5);
    } finally {
      await closeStack(isolated);
    }
  });

  it('limits concurrency separately from the five-answer quota', async () => {
    const isolated = await boot({}, {
      ...SUGGESTED_LIMITS,
      globalChatConcurrency: 1,
      visitorChatConcurrency: 1,
      queueMax: 0,
    });
    try {
      const ipA = nextIp();
      const ipB = nextIp();
      const first = await createSession(isolated, ipA);
      const second = await createSession(isolated, ipB);
      const tokenA = first.headers['x-wiki-ai-visitor'];
      const tokenB = second.headers['x-wiki-ai-visitor'];
      const conversationA = JSON.parse(first.body).conversationId;
      const conversationB = JSON.parse(second.body).conversationId;
      const payload = JSON.stringify({conversationId: conversationA, turnId: 'turn_hold', message: 'hold'});
      const busy = await new Promise((resolve, reject) => {
        const req = http.request(
          {
            hostname: '127.0.0.1',
            port: isolated.port,
            path: '/api/wiki-ai/agent/chat',
            method: 'POST',
            agent: false,
            headers: {
              Origin: 'https://wiki.seeedstudio.com',
              'X-Client-Ip': ipA,
              'X-Client-Country': 'CN',
              [VISITOR_HEADER]: tokenA,
              'Content-Type': 'application/json',
              'Content-Length': Buffer.byteLength(payload),
            },
          },
          (res) => {
            res.once('data', async () => {
              const sameVisitor = await request({
                port: isolated.port,
                method: 'POST',
                requestPath: '/api/wiki-ai/agent/chat',
                token: tokenA,
                ip: ipA,
                body: {conversationId: conversationA, turnId: 'turn_same', message: 'Hello'},
              });
              const other = await request({
                port: isolated.port,
                method: 'POST',
                requestPath: '/api/wiki-ai/agent/chat',
                token: tokenB,
                ip: ipB,
                body: {conversationId: conversationB, turnId: 'turn_b', message: 'Hello'},
              });
              req.destroy();
              resolve({sameVisitor, other});
            });
          },
        );
        req.on('error', () => {});
        req.end(payload);
        setTimeout(() => {
          req.destroy();
          reject(new Error('concurrency hold timed out'));
        }, 3000);
      });
      assert.equal(busy.sameVisitor.status, 429);
      assert.equal(JSON.parse(busy.sameVisitor.body).error.code, 'busy');
      assert.equal(busy.other.status, 429);
      assert.equal(JSON.parse(busy.other.body).error.code, 'busy');
      assert.equal(quotaFrom(busy.sameVisitor.body), null);
      assert.equal(quotaFrom(busy.other.body), null);
    } finally {
      await closeStack(isolated);
    }
  });

  it('keeps quota and rate limits after a restart and drops unfinished reservations', async () => {
    const isolated = await boot();
    try {
      const ip = nextIp();
      const created = await createSession(isolated, ip);
      const token = created.headers['x-wiki-ai-visitor'];
      const conversationId = JSON.parse(created.body).conversationId;
      const done = await chat(isolated, {token, conversationId, turnId: 'turn_saved', message: 'Hello', ip});
      assert.equal(quotaFrom(done.body).used, 1);
      await stopGateway(isolated.server);
      const saved = readGatewayState(isolated.stateFile);
      assert.equal(saved.sessions.length, 1);
      const stored = saved.sessions[0];
      assert.deepEqual(JSON.parse(stored.completed), ['turn_saved']);
      assert.equal(Object.hasOwn(stored, 'pending'), false);
      assert.equal(stored.token, CONV_TOKEN);
      assert.equal(saved.buckets.some((bucket) => bucket.key === `session:ip:hour:${ip}`), true);
      assert.equal(saved.buckets.some((bucket) => bucket.key.startsWith('req:')), false);
      const agent = {
        mode: 'real',
        ready: true,
        upstreamUrl: `http://127.0.0.1:${isolated.fake.port}`,
        apiKey: AGENT_KEY,
        feedbackWrite: true,
        supportWrite: true,
      };
      const restarted = await startGateway(
        {
          listenHost: '127.0.0.1',
          stateFile: isolated.stateFile,
          allowedHosts: ['omega-agent.seeed.cc'],
          visitorSecret: SECRET,
          visitorTtlMs: 30 * 24 * 60 * 60 * 1000,
          agent,
          policy: policyFor(),
        },
        {host: '127.0.0.1', port: 0},
      );
      isolated.server = restarted;
      isolated.port = restarted.address().port;
      const continued = await chat(isolated, {token, conversationId, turnId: 'turn_next', message: 'Hello', ip});
      assert.equal(continued.status, 200);
      assert.equal(quotaFrom(continued.body).used, 2);
      await stopGateway(isolated.server);
      const db = new DatabaseSync(stateDbPath(isolated.stateFile));
      db.prepare('UPDATE visitors SET exp = 1').run();
      db.close();
      const expired = await startGateway(
        {
          listenHost: '127.0.0.1',
          stateFile: isolated.stateFile,
          allowedHosts: [],
          visitorSecret: SECRET,
          visitorTtlMs: 30 * 24 * 60 * 60 * 1000,
          agent,
          policy: policyFor(),
        },
        {host: '127.0.0.1', port: 0},
      );
      isolated.server = expired;
      isolated.port = expired.address().port;
      const rejected = await chat(isolated, {token, conversationId, turnId: 'turn_after', message: 'Hello', ip});
      assert.equal(rejected.status, 401);
      const forged = signVisitorToken({v: 'vis_' + 'ab'.repeat(16), j: 'cd'.repeat(16), iat: 1, exp: 1}, SECRET);
      const stale = await request({
        port: isolated.port,
        method: 'POST',
        requestPath: '/api/wiki-ai/agent/sessions',
        token: forged,
        ip,
        body: {},
      });
      assert.equal(stale.status, 401);
      assert.equal(stale.headers['x-wiki-ai-visitor'], undefined);
    } finally {
      await closeStack(isolated);
    }
  });

  it('stops credential rotation, session bursts, and repeated tickets', async () => {
    const limits = {
      ...SUGGESTED_LIMITS,
      credentialIssuancePerHour: 1,
      ipSessionsPerHour: 2,
      visitorTicketsPerHour: 1,
    };
    const isolated = await boot({}, limits);
    try {
      const ip = nextIp();
      const created = await createSession(isolated, ip);
      assert.equal(created.status, 201);
      const rotated = await createSession(isolated, ip);
      assert.equal(rotated.status, 429);
      assert.equal(JSON.parse(rotated.body).error.code, 'rate_limited');
      assert.equal(rotated.headers['x-wiki-ai-visitor'], undefined);
      const token = created.headers['x-wiki-ai-visitor'];
      const second = await createSession(isolated, ip, {[VISITOR_HEADER]: token});
      assert.equal(second.status, 201);
      const third = await createSession(isolated, ip, {[VISITOR_HEADER]: token});
      assert.equal(third.status, 429);
      const conversationId = JSON.parse(created.body).conversationId;
      const answer = await chat(isolated, {token, conversationId, turnId: 'turn_ticket', message: 'Hello', ip});
      assert.equal(answer.status, 200);
      const ticket = {
        conversationId,
        turnId: 'turn_ticket',
        attemptId: 'attempt_turn_ticket',
        email: 'person@example.com',
      };
      const firstTicket = await request({
        port: isolated.port,
        method: 'POST',
        requestPath: '/api/wiki-ai/agent/support-tickets',
        token,
        ip,
        body: ticket,
      });
      assert.equal(firstTicket.status, 200);
      const supportHits = isolated.fake.hits.support;
      const secondTicket = await request({
        port: isolated.port,
        method: 'POST',
        requestPath: '/api/wiki-ai/agent/support-tickets',
        token,
        ip,
        body: ticket,
      });
      assert.equal(secondTicket.status, 429);
      assert.equal(JSON.parse(secondTicket.body).error.code, 'rate_limited');
      assert.equal(isolated.fake.hits.support, supportHits);
    } finally {
      await closeStack(isolated);
    }
  });

  it('forgets minute request windows after a restart and keeps hourly session limits', async () => {
    const limits = {...SUGGESTED_LIMITS, ipRequestsPerMinute: 1, ipSessionsPerHour: 1};
    const isolated = await boot({}, limits);
    try {
      const ip = nextIp();
      const created = await createSession(isolated, ip);
      assert.equal(created.status, 201);
      const token = created.headers['x-wiki-ai-visitor'];
      const blockedNow = await createSession(isolated, ip, {[VISITOR_HEADER]: token});
      assert.equal(blockedNow.status, 429);
      assert.equal(JSON.parse(blockedNow.body).error.code, 'rate_limited');
      const agent = {
        mode: 'real',
        ready: true,
        upstreamUrl: `http://127.0.0.1:${isolated.fake.port}`,
        apiKey: AGENT_KEY,
        feedbackWrite: true,
        supportWrite: true,
      };
      await stopGateway(isolated.server);
      const saved = readGatewayState(isolated.stateFile);
      assert.equal(saved.buckets.some((bucket) => bucket.key.startsWith('req:')), false);
      assert.equal(saved.buckets.some((bucket) => bucket.key === `session:ip:hour:${ip}`), true);
      const restarted = await startGateway(
        {
          listenHost: '127.0.0.1',
          stateFile: isolated.stateFile,
          allowedHosts: ['omega-agent.seeed.cc'],
          visitorSecret: SECRET,
          visitorTtlMs: 30 * 24 * 60 * 60 * 1000,
          agent,
          policy: policyFor({}, limits),
        },
        {host: '127.0.0.1', port: 0},
      );
      isolated.server = restarted;
      isolated.port = restarted.address().port;
      const blockedAfter = await createSession(isolated, ip, {[VISITOR_HEADER]: token});
      assert.equal(blockedAfter.status, 429);
      assert.equal(JSON.parse(blockedAfter.body).error.code, 'rate_limited');
    } finally {
      await closeStack(isolated);
    }
  });

  it('rejects oversized questions without using an answer', async () => {
    const ip = nextIp();
    const created = await createSession(stack, ip);
    const token = created.headers['x-wiki-ai-visitor'];
    const conversationId = JSON.parse(created.body).conversationId;
    const tooLong = await chat(stack, {
      token,
      conversationId,
      turnId: 'turn_long',
      message: 'x'.repeat(12001),
      ip,
    });
    assert.equal(tooLong.status, 400);
    const done = await chat(stack, {token, conversationId, turnId: 'turn_ok', message: 'Hello', ip});
    assert.equal(quotaFrom(done.body).used, 1);
  });

  it('closes immediately when the policy file is switched off', async () => {
    const fake = await startFake();
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-ai-gw-policy-'));
    const stateFile = path.join(dir, 'state.json');
    const configPath = path.join(dir, 'gateway.config.json');
    const written = {
      listenHost: '127.0.0.1',
      listenPort: 9,
      allowedHosts: ['omega-agent.seeed.cc'],
      allowedOrigins: ['https://wiki.seeedstudio.com'],
      stateFile,
      visitorTtlSeconds: 3600,
      open: true,
      emergencyClosed: false,
      supportEmailNotice: false,
      trustedProxies: ['127.0.0.1'],
      clientIpHeader: 'X-Client-Ip',
      countryHeader: 'X-Client-Country',
      countryAllow: ['CN'],
      agent: {upstreamUrl: `http://127.0.0.1:${fake.port}`, feedbackEnabled: true, supportEnabled: true},
      limits: SUGGESTED_LIMITS,
    };
    fs.writeFileSync(configPath, JSON.stringify(written));
    const loaded = loadGatewayConfig(configPath, {
      WIKI_AI_AGENT_API_KEY: AGENT_KEY,
      WIKI_AI_VISITOR_SECRET: SECRET,
      WIKI_AI_AGENT_FEEDBACK_ENABLED: '1',
      WIKI_AI_AGENT_SUPPORT_ENABLED: '1',
    });
    const server = await startGateway(loaded, {host: '127.0.0.1', port: 0});
    try {
      const ip = nextIp();
      const opened = await request({port: server.address().port, requestPath: '/api/wiki-ai/availability', ip});
      assert.equal(JSON.parse(opened.body).enabled, true);
      written.supportEmailNotice = true;
      fs.writeFileSync(configPath, JSON.stringify(written));
      const noticed = await request({port: server.address().port, requestPath: '/api/wiki-ai/availability', ip});
      assert.deepEqual(JSON.parse(noticed.body), {enabled: true, state: 'open', waitSeconds: 0, supportEmailNotice: true});
      written.emergencyClosed = true;
      fs.writeFileSync(configPath, JSON.stringify(written));
      const closed = await request({port: server.address().port, requestPath: '/api/wiki-ai/availability', ip});
      assert.deepEqual(JSON.parse(closed.body), {enabled: false, state: 'closed'});
      const denied = await request({
        port: server.address().port,
        method: 'POST',
        requestPath: '/api/wiki-ai/agent/sessions',
        ip,
        body: {},
      });
      assert.equal(denied.status, 403);
      assert.equal(JSON.parse(denied.body).error.code, 'closed');
    } finally {
      await stopGateway(server);
      await close(fake.server);
      fs.rmSync(dir, {recursive: true, force: true});
    }
  });

  it('refuses unsafe startup and keeps the suggested limits in the example', () => {
    assert.throws(() => assertBindableHost('0.0.0.0'), /specific IPv4/);
    assert.throws(() => loadGatewayConfig(EXAMPLE, {}), /example gateway config/);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-ai-gw-refuse-'));
    const secretFile = path.join(dir, 'with-secret.json');
    fs.writeFileSync(
      secretFile,
      JSON.stringify({
        listenHost: '127.0.0.1',
        listenPort: 9,
        stateFile: path.join(dir, 'state.json'),
        apiKey: 'file-secret-should-not-load',
        agent: {upstreamUrl: 'http://127.0.0.1:9'},
      }),
    );
    assert.throws(() => loadGatewayConfig(secretFile, {}), /environment variables/);
    const publicUpstream = path.join(dir, 'public-upstream.json');
    fs.writeFileSync(
      publicUpstream,
      JSON.stringify({
        listenHost: '127.0.0.1',
        listenPort: 9,
        stateFile: path.join(dir, 'state.json'),
        agent: {upstreamUrl: 'http://192.0.2.10:8787'},
      }),
    );
    assert.throws(() => loadGatewayConfig(publicUpstream, {WIKI_AI_AGENT_API_KEY: AGENT_KEY}), /127\.0\.0\.1/);
    const example = JSON.parse(fs.readFileSync(EXAMPLE, 'utf8'));
    assert.equal(example.open, false);
    assert.equal(example.countryMode, 'geoip');
    assert.equal(example.countryHeader, '');
    assert.equal(example.geoipDatabase, '');
    assert.deepEqual(example.trustedProxies, []);
    assert.deepEqual(example.clientIpAllow, []);
    assert.equal(example.listenHost, '192.0.2.10');
    assert.notEqual(example.listenHost, '0.0.0.0');
    assert.equal(example.listenPort, 8787);
    assert.equal(example.agent.upstreamUrl, 'http://127.0.0.1:8787');
    assert.deepEqual(example.agent.upstreamUrls, ['http://127.0.0.1:8787', 'http://127.0.0.1:8788']);
    assert.equal(example.loadTiers, true);
    assert.equal(JSON.stringify(example).includes('192.168.'), false);
    for (const [key, value] of Object.entries(SUGGESTED_LIMITS)) {
      assert.equal(example.limits[key], value, key);
    }
    assert.equal(example.limits.turnsPerConversation, 5);
    assert.equal(example.limits.queueMax, 200);
    assert.equal(example.limits.queueMaxWaitSeconds, 90);
    assert.equal(example.limits.chatConcurrencyMin, 4);
    assert.equal(example.limits.chatConcurrencyMax, 64);
    assert.equal(example.limits.workerChatConcurrency, 8);
    assert.equal(example.limits.tier1WaitSeconds, 15);
    assert.equal(example.limits.tier2WaitSeconds, 45);
    assert.equal(example.limits.maxVisitors, 1000000);
    assert.equal(example.limits.globalAvailabilityPerMinute, 30000);
    assert.deepEqual(example.allowedOrigins, ['https://wiki.seeedstudio.com']);
    fs.rmSync(dir, {recursive: true, force: true});
  });

  it('parses quota events and keeps visitor credentials out of URLs', () => {
    const parser = new NdjsonStreamParser();
    const quotaLine = JSON.stringify({type: 'quota', quota: {limit: 5, used: 1, remaining: 4, exhausted: false}});
    const resultLine = JSON.stringify({
      type: 'result',
      result: {
        conversationId: 'conv_example',
        turnId: 'turn_example',
        attemptId: 'attempt_example',
        reply: {text: 'Hi', sources: []},
        actions: {feedbackAvailable: true, supportAvailable: true},
      },
    });
    const parsed = parser.push(`${quotaLine}\n${resultLine}\n`);
    assert.deepEqual(
      parsed.events.map((event) => event.type),
      ['quota', 'result'],
    );
    assert.equal(VISITOR_HEADER, CLIENT_VISITOR_HEADER);
    const previousWindow = globalThis.window;
    const previousStorage = globalThis.sessionStorage;
    const memory = new Map();
    globalThis.sessionStorage = {
      getItem: (key) => (memory.has(key) ? memory.get(key) : null),
      setItem: (key, value) => memory.set(key, String(value)),
      removeItem: (key) => memory.delete(key),
    };
    globalThis.window = {__WIKI_AI_API_ORIGIN__: 'https://omega-agent.seeed.cc'};
    try {
      assert.equal(readVisitorToken(), '');
      const anonymous = visitorRequestOptions({Accept: 'application/json'});
      assert.equal(anonymous.credentials, 'omit');
      assert.equal(anonymous.headers[VISITOR_HEADER], undefined);
      const token = `wvv1.${'a'.repeat(24)}.${'b'.repeat(24)}`;
      assert.equal(writeVisitorToken(token), true);
      const authed = visitorRequestOptions({Accept: 'application/json'});
      assert.equal(authed.credentials, 'omit');
      assert.equal(authed.headers[VISITOR_HEADER], token);
      assert.equal(JSON.stringify(authed).includes('?'), false);
      assert.equal(readVisitorToken(), token);
      clearVisitorToken();
      assert.equal(readVisitorToken(), '');
    } finally {
      if (previousWindow === undefined) {
        delete globalThis.window;
      } else {
        globalThis.window = previousWindow;
      }
      if (previousStorage === undefined) {
        delete globalThis.sessionStorage;
      } else {
        globalThis.sessionStorage = previousStorage;
      }
    }
    assert.equal(
      translate('en', 'support.emailConfirm'),
      'A confirmation email will be sent to the email address you provided.',
    );
    assert.equal(translate('zh-CN', 'support.emailConfirm'), '我们将向您填写的邮箱发送工单确认邮件。');
    assert.equal(
      translate('en', 'support.followUp'),
      'Our technical support team will get back to you as soon as possible.',
    );
    assert.equal(translate('zh-CN', 'support.followUp'), '我们的技术支持团队将尽快与您联系。');
    for (const locale of LOCALES) {
      assert.notEqual(translate(locale, 'support.emailConfirm'), 'support.emailConfirm');
      assert.notEqual(translate(locale, 'support.followUp'), 'support.followUp');
      assert.notEqual(translate(locale, 'support.followUp'), translate(locale, 'support.emailConfirm'));
      assert.notEqual(translate(locale, 'error.closed'), 'error.closed');
      assert.notEqual(translate(locale, 'error.rateLimited'), 'error.rateLimited');
      assert.notEqual(translate(locale, 'error.visitor'), 'error.visitor');
      assert.notEqual(translate(locale, 'error.unavailable'), 'error.unavailable');
      assert.equal(translate(locale, 'limit.startNew').length > 0, true);
      assert.equal(translate(locale, 'limit.contact').length > 0, true);
    }
    assert.equal(shouldShowSupportEmailNotice({enabled: false, real: true, phase: 'created'}), false);
    assert.equal(shouldShowSupportEmailNotice({enabled: true, real: true, phase: 'created'}), true);
    assert.equal(shouldShowSupportEmailNotice({enabled: true, real: false, phase: 'created'}), false);
    assert.equal(shouldShowSupportEmailNotice({enabled: true, real: true, phase: 'submitting'}), false);
    const liveCreated = {status: 'created', mode: 'live', ticketNumber: '88421'};
    const liveCreatedWithoutNumber = {status: 'created', mode: 'live', ticketNumber: null};
    const simulatedCreated = {status: 'created', mode: 'simulated', ticketNumber: '102486'};
    assert.equal(shouldShowSupportFollowUp({phase: 'created', receipt: liveCreated, realWrites: true}), true);
    assert.equal(shouldShowSupportFollowUp({phase: 'created', receipt: liveCreatedWithoutNumber, realWrites: true}), true);
    assert.equal(shouldShowSupportFollowUp({phase: 'created', receipt: liveCreated, realWrites: false}), true);
    assert.equal(shouldShowSupportFollowUp({phase: 'created', receipt: simulatedCreated, realWrites: true}), false);
    assert.equal(shouldShowSupportFollowUp({phase: 'created', receipt: simulatedCreated, realWrites: false}), false);
    assert.equal(shouldShowSupportFollowUp({phase: 'submitting', receipt: {status: 'submitting', mode: 'live'}, realWrites: true}), false);
    assert.equal(shouldShowSupportFollowUp({phase: 'needs_review', receipt: {status: 'needs_review', mode: 'live', reference: 'ref_review'}, realWrites: true}), false);
    assert.equal(shouldShowSupportFollowUp({phase: 'retryable', receipt: {status: 'retryable', mode: 'live'}, realWrites: true}), false);
    assert.equal(shouldShowSupportFollowUp({phase: 'failed', receipt: liveCreated, realWrites: true}), false);
    assert.equal(shouldShowSupportFollowUp({phase: 'created', receipt: null, realWrites: true}), false);
  });

  it('rejects an illegal model before the agent and shares the five-turn quota', async () => {
    const ip = nextIp();
    const created = await createSession(stack, ip);
    const token = created.headers['x-wiki-ai-visitor'];
    const conversationId = JSON.parse(created.body).conversationId;
    const chatsBefore = stack.fake.hits.chat;
    for (const model of ['hidden', 'gemini-2.5-pro', '', 'Flash', 1, null, ['pro']]) {
      const rejected = await chat(stack, {token, conversationId, turnId: 'turn_bad_model', message: 'Hello', ip, model});
      assert.equal(rejected.status, 400);
      assert.equal(JSON.parse(rejected.body).error.code, 'bad_model');
      assert.equal(rejected.body.includes(AGENT_KEY), false);
    }
    assert.equal(stack.fake.hits.chat, chatsBefore);
    const profiles = ['flash', 'pro', 'flash', 'pro', 'flash'];
    for (let index = 0; index < profiles.length; index += 1) {
      const done = await chat(stack, {
        token,
        conversationId,
        turnId: `turn_model_${index + 1}`,
        message: index === 0 ? 'activity' : 'Hello',
        ip,
        model: profiles[index],
      });
      assert.equal(done.status, 200);
      assert.equal(quotaFrom(done.body).used, index + 1);
      const result = events(done.body).find((event) => event.type === 'result').result;
      assert.equal(result.model, profiles[index]);
      assert.equal(Object.hasOwn(result, 'modelId'), false);
      assert.equal(Object.hasOwn(result, 'provider'), false);
      assert.equal(result.actions.feedbackAvailable, true);
      assert.equal(result.actions.supportAvailable, true);
      assert.equal(done.body.includes('internal-model-should-not-leak'), false);
      assert.equal(done.body.includes('internal-provider'), false);
      if (index === 0) {
        assert.equal(events(done.body).some((event) => event.type === 'activity'), true);
      }
    }
    const forwarded = stack.fake.seen.chats.filter((entry) => entry.conversationId === conversationId);
    assert.deepEqual(
      forwarded.map((entry) => entry.model),
      profiles,
    );
    const replay = await chat(stack, {
      token,
      conversationId,
      turnId: 'turn_model_1',
      message: 'activity',
      ip,
      model: 'flash',
    });
    assert.equal(replay.status, 200);
    assert.equal(quotaFrom(replay.body).used, 5);
    const blocked = await chat(stack, {
      token,
      conversationId,
      turnId: 'turn_model_6',
      message: 'Hello',
      ip,
      model: 'pro',
    });
    assert.equal(blocked.status, 429);
    assert.equal(JSON.parse(blocked.body).error.code, 'quota_exhausted');
    const omitted = await createSession(stack, ip, {[VISITOR_HEADER]: token});
    const omittedId = JSON.parse(omitted.body).conversationId;
    const legacy = await chat(stack, {token, conversationId: omittedId, turnId: 'turn_legacy', message: 'Hello', ip});
    assert.equal(legacy.status, 200);
    const legacyForwarded = stack.fake.seen.chats.find((entry) => entry.turnId === 'turn_legacy');
    assert.equal(Object.hasOwn(legacyForwarded, 'model'), true);
    assert.equal(legacyForwarded.model, undefined);
    assert.equal(Object.hasOwn(events(legacy.body).find((event) => event.type === 'result').result, 'model'), false);
  });

  it('forwards a legacy knowledge-base source through the simulated upstream', async () => {
    const ip = nextIp();
    const created = await createSession(stack, ip);
    const token = created.headers['x-wiki-ai-visitor'];
    const conversationId = JSON.parse(created.body).conversationId;
    const done = await chat(stack, {
      token,
      conversationId,
      turnId: 'turn_legacy_sources',
      message: 'legacy-knowledge',
      ip,
    });
    assert.equal(done.status, 200);
    const result = events(done.body).find((event) => event.type === 'result');
    assert.equal(result.result.reply.text, 'See [E1], [E2][E11].');
    assert.deepEqual(result.result.reply.sources, [
      {id: 'E1', url: 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/'},
      {id: 'E2', kind: 'knowledge-base', url: null},
      {id: 'E11', kind: 'knowledge-base', url: null},
    ]);
    for (const secret of [
      'Agent knowledge',
      'XIAO guide',
      'internal-legacy-title',
      'plain-agent',
      'needId',
      'n-wiki',
      'n11',
      '/srv/private',
      'secret.internal',
      '/opt/secret',
      'D:\\\\secret\\\\legacy',
      'legacy.pdf',
    ]) {
      assert.equal(done.body.includes(secret), false, secret);
    }
  });
});
