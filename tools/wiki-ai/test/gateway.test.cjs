'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const {test} = require('node:test');

const {rollout} = require('../rollout.cjs');
const {composePolicy} = require('../gatewayPolicy.cjs');
const {createGatewayStore} = require('../gatewayStore.cjs');
const {createScheduler} = require('../gatewayScheduler.cjs');
const {loadGatewayConfig, startGateway} = require('../gateway.cjs');

const LIMITS = {
  ipRequestsPerMinute: 100, visitorRequestsPerMinute: 100, availabilityPerMinute: 100, ipSessionsPerHour: 20,
  visitorSessionsPerHour: 20, ipSessionsPerDay: 60, credentialIssuancePerHour: 20, globalSessionsPerMinute: 600,
  visitorChatConcurrency: 1, globalChatConcurrency: 1, ipTicketsPerHour: 10, visitorTicketsPerHour: 5,
  maxQuestionChars: 12000, maxBodyBytes: 65536,
};
const API_KEY = 'a'.repeat(40);
const ORIGIN = 'https://wiki.seeedstudio.com';

function temporary() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-gateway-'));
}

test('optional limits default when absent, and invalid values close the policy', () => {
  const runtime = {visitorSecret: 's'.repeat(32), agentReady: true, upstreamLoopback: true, listenHost: '127.0.0.1'};
  const base = {open: true, limits: LIMITS};
  const policy = composePolicy(base, runtime);
  assert.equal(policy.limitsOk, true);
  assert.equal(policy.limits.turnsPerConversation, 5);
  assert.equal(policy.limits.chatConcurrencyMax, LIMITS.globalChatConcurrency);
  assert.equal(policy.limits.chatConcurrencyMin, 1);
  assert.equal(composePolicy({...base, limits: {...LIMITS, globalChatConcurrency: 8}}, runtime).limits.chatConcurrencyMin, 4);
  assert.equal(policy.limits.queueMax, 200);
  assert.equal(policy.loadTiers, true);
  assert.equal(composePolicy({...base, limits: {...LIMITS, queueMax: -1}}, runtime).limitsOk, false);
  assert.equal(composePolicy({...base, limits: {...LIMITS, chatConcurrencyMin: 9, chatConcurrencyMax: 8}}, runtime).limitsOk, false);
  assert.equal(composePolicy({...base, loadTiers: false}, runtime).loadTiers, false);
});

test('the store migrates state.json once and keeps sessions, turns and daily limits in SQLite', () => {
  const dir = temporary();
  const stateFile = path.join(dir, 'state.json');
  const now = Date.now();
  fs.writeFileSync(stateFile, JSON.stringify({
    version: 1,
    visitors: {vis_0123456789abcdef0123456789abcdef: {jti: 'j1', exp: now + 60000}, vis_old: {jti: 'j0', exp: now - 1}},
    sessions: {'vis_0123456789abcdef0123456789abcdef\nconv1': {token: 't1', expiresAt: '', createdAt: now, completed: ['turn1']}},
    buckets: {'session:ip:day:1.2.3.4': {start: now, count: 3, windowMs: 86400000}, 'avail:1.2.3.4': {start: now, count: 9}},
  }));
  const store = createGatewayStore(stateFile, () => {});
  assert.deepEqual(store.migrated, {visitors: 1, sessions: 1, buckets: 1});
  assert.equal(fs.existsSync(stateFile), false);
  assert.equal(store.quotaFor('vis_0123456789abcdef0123456789abcdef', 'conv1', 5).used, 1);
  assert.equal(store.take('session:ip:day:1.2.3.4', 4, 86400000).ok, true);
  assert.equal(store.take('session:ip:day:1.2.3.4', 4, 86400000).ok, false);
  assert.equal(store.beginTurn('vis_0123456789abcdef0123456789abcdef', 'conv1', 'turn2', 2).ok, true);
  assert.equal(store.beginTurn('vis_0123456789abcdef0123456789abcdef', 'conv1', 'turn3', 2).ok, false);
  assert.equal(store.completeTurn('vis_0123456789abcdef0123456789abcdef', 'conv1', 'turn2', 2).exhausted, true);
  store.close();

  const reopened = createGatewayStore(stateFile, () => {});
  assert.equal(reopened.migrated, null);
  assert.equal(reopened.take('session:ip:day:1.2.3.4', 4, 86400000).ok, false);
  assert.equal(reopened.quotaFor('vis_0123456789abcdef0123456789abcdef', 'conv1', 5).used, 2);
  reopened.close();
});

test('a visitor credential is refused only past maxVisitors', () => {
  const dir = temporary();
  const store = createGatewayStore(path.join(dir, 'state.json'), () => {});
  const secret = 's'.repeat(40);
  assert.ok(store.issueVisitor(secret, 60000, Date.now(), 2));
  assert.ok(store.issueVisitor(secret, 60000, Date.now(), 2));
  assert.equal(store.issueVisitor(secret, 60000, Date.now(), 2), null);
  const issued = store.issueVisitor(secret, 60000, Date.now(), 3);
  assert.equal(store.verifyVisitor(issued.token, secret).ok, true);
  store.close();
});

function fakeLoad(reports) {
  return async (url) => {
    const worker = url.replace(/\/(api\/v1\/load|healthz)$/, '');
    const report = reports[worker];
    if (report === 'down') {
      throw new Error('ECONNREFUSED');
    }
    if (report === 'old') {
      return url.endsWith('/healthz') ? {status: 200, body: {status: 'ok'}} : {status: 404, body: null};
    }
    return {status: 200, body: report};
  };
}

const quiet = {calls: 0, errors: 0, rateLimited: 0, firstByteP90Ms: 0};

test('the scheduler starts chats on the least busy worker and queues the rest, follow-ups first', async () => {
  let limits = {...LIMITS, globalChatConcurrency: 2, chatConcurrencyMax: 2, chatConcurrencyMin: 1, queueMax: 5, queueMaxWaitSeconds: 300};
  const reports = {
    'http://127.0.0.1:1': {active: 0, max: 1, draining: false, loop: {p99Ms: 5}, llm: quiet, omega: {p90Ms: 100}},
    'http://127.0.0.1:2': {active: 0, max: 1, draining: false, loop: {p99Ms: 5}, llm: quiet, omega: {p90Ms: 100}},
  };
  const scheduler = createScheduler({urls: Object.keys(reports), apiKey: API_KEY, getLimits: () => limits, load: fakeLoad(reports)});
  await scheduler.pollAll();
  const first = await scheduler.acquire().promise;
  const second = await scheduler.acquire().promise;
  assert.deepEqual([first.worker, second.worker].sort(), Object.keys(reports));
  const order = [];
  const waitingFirstTurn = scheduler.acquire({onQueued: (position) => order.push(['first-turn', position])});
  const waitingFollowUp = scheduler.acquire({followUp: true, onQueued: (position) => order.push(['follow-up', position])});
  assert.deepEqual(order, [['first-turn', 1], ['follow-up', 2]]);
  assert.equal(scheduler.state().pressure, 'holding');
  first.release({completed: true});
  const next = await waitingFollowUp.promise;
  assert.equal(next.ok, true);
  assert.equal(next.worker, first.worker);
  const left = scheduler.acquire();
  left.cancel();
  assert.deepEqual(await left.promise, {ok: false, reason: 'left', retryAfter: 0});
  second.release({completed: true});
  assert.equal((await waitingFirstTurn.promise).ok, true);
  limits = {...limits, queueMax: 0};
  assert.equal((await scheduler.acquire().promise).reason, 'queue_full');
  assert.equal(scheduler.state().state, 'busy');
});

test('the adaptive limit rises with demand, falls under model stress, and stays within capacity', async () => {
  const limits = {...LIMITS, globalChatConcurrency: 2, chatConcurrencyMin: 1, chatConcurrencyMax: 10, queueMax: 50, queueMaxWaitSeconds: 600};
  const report = {active: 0, max: 6, draining: false, loop: {p99Ms: 5}, llm: {calls: 20, errors: 0, rateLimited: 0, firstByteP90Ms: 400}, omega: {p90Ms: 100}};
  const reports = {'http://127.0.0.1:1': report};
  const logs = [];
  const scheduler = createScheduler({urls: Object.keys(reports), apiKey: API_KEY, getLimits: () => limits, load: fakeLoad(reports), logEvent: (event) => logs.push(event)});
  await scheduler.pollAll();
  for (let index = 0; index < 4; index += 1) {
    scheduler.acquire();
  }
  scheduler.adjust();
  assert.equal(scheduler.snapshot().limit, 4);
  scheduler.adjust();
  assert.equal(scheduler.snapshot().limit, 6, 'capped by the worker capacity');
  report.llm = {calls: 20, errors: 1, rateLimited: 1, firstByteP90Ms: 400};
  await scheduler.pollAll();
  scheduler.adjust();
  assert.equal(scheduler.snapshot().limit, 4);
  report.llm = {calls: 20, errors: 0, rateLimited: 0, firstByteP90Ms: 1000};
  await scheduler.pollAll();
  scheduler.adjust();
  assert.equal(scheduler.snapshot().limit, 3, 'first-byte latency above twice the baseline is stress');
  assert.ok(logs.some((event) => event.event === 'limit' && event.stressed));
  assert.equal(scheduler.snapshot().tier, 1, 'first-byte latency above 1.5x the baseline asks for tier 1');
  report.llm = {calls: 20, errors: 2, rateLimited: 2, firstByteP90Ms: 400};
  await scheduler.pollAll();
  scheduler.adjust();
  assert.equal(scheduler.snapshot().tier, 2, 'model errors ask for tier 2');
});

test('lagging workers are used last, and every lagging worker still serves', async () => {
  const limits = {...LIMITS, globalChatConcurrency: 4, chatConcurrencyMax: 4};
  const reports = {
    'http://127.0.0.1:1': {active: 0, max: 4, draining: false, loop: {p99Ms: 900}, llm: quiet, omega: {p90Ms: 0}},
    'http://127.0.0.1:2': {active: 0, max: 1, draining: false, loop: {p99Ms: 20}, llm: quiet, omega: {p90Ms: 0}},
  };
  const scheduler = createScheduler({urls: Object.keys(reports), apiKey: API_KEY, getLimits: () => limits, load: fakeLoad(reports)});
  await scheduler.pollAll();
  assert.equal((await scheduler.acquire().promise).worker, 'http://127.0.0.1:2');
  assert.equal((await scheduler.acquire().promise).worker, 'http://127.0.0.1:1');
  reports['http://127.0.0.1:2'].loop.p99Ms = 900;
  await scheduler.pollAll();
  assert.equal(scheduler.snapshot().workers.filter((worker) => worker.usable).length, 2);
});

test('workers that are stuck, drain, fail or predate /api/v1/load are handled', async () => {
  const limits = {...LIMITS, globalChatConcurrency: 4, chatConcurrencyMax: 4, workerChatConcurrency: 3};
  const reports = {
    'http://127.0.0.1:1': {active: 0, max: 2, draining: false, loop: {p99Ms: 2500}, llm: quiet, omega: {p90Ms: 0}},
    'http://127.0.0.1:2': {active: 0, max: 2, draining: true, loop: {p99Ms: 5}, llm: quiet, omega: {p90Ms: 0}},
    'http://127.0.0.1:3': 'old',
    'http://127.0.0.1:4': 'down',
  };
  const logs = [];
  const scheduler = createScheduler({urls: Object.keys(reports), apiKey: API_KEY, getLimits: () => limits, load: fakeLoad(reports), logEvent: (event) => logs.push(event)});
  for (let index = 0; index < 3; index += 1) {
    await scheduler.pollAll();
  }
  const usable = scheduler.snapshot().workers.filter((worker) => worker.usable).map((worker) => worker.url);
  assert.deepEqual(usable, ['http://127.0.0.1:3']);
  assert.equal(scheduler.snapshot().capacity, 3);
  assert.ok(logs.some((event) => event.reason === 'event_loop_lag'));
  assert.ok(logs.some((event) => event.reason === 'unreachable'));
  const grant = await scheduler.acquire().promise;
  assert.equal(grant.worker, 'http://127.0.0.1:3');
});

function request(port, {method = 'GET', pathname, headers = {}, body}) {
  return new Promise((resolve, reject) => {
    const req = http.request({host: '127.0.0.1', port, method, path: pathname, headers}, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => resolve({status: res.statusCode, headers: res.headers, text: Buffer.concat(chunks).toString('utf8')}));
    });
    req.on('error', reject);
    req.end(body);
  });
}

/** A bot worker double: /api/v1/load, sessions, and a chat that streams once `release` is called. */
function fakeWorker() {
  const gates = [];
  const tiers = [];
  const server = http.createServer((req, res) => {
    if (req.url === '/api/v1/load') {
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({status: 'ok', active: 0, max: 4, draining: false, loop: {p99Ms: 3}, llm: quiet, omega: {p90Ms: 50}}));
      return;
    }
    if (req.url === '/api/v1/sessions') {
      res.writeHead(201, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({conversationId: `conv${Math.random().toString(16).slice(2, 10)}`, conversationToken: 'token', expiresAt: ''}));
      return;
    }
    if (req.url === '/api/v1/chat') {
      tiers.push(req.headers['x-wiki-load-tier'] || '0');
      const chunks = [];
      req.on('data', (chunk) => chunks.push(chunk));
      req.on('end', () => {
        const {turnId, conversationId} = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        res.writeHead(200, {'Content-Type': 'application/x-ndjson'});
        res.write(`${JSON.stringify({type: 'activity', step: 'understand', label: 'Understanding your question', elapsedMs: 1})}\n`);
        gates.push(() => {
          res.write(`${JSON.stringify({type: 'answer_delta', delta: 'Use the guide.'})}\n`);
          res.end(`${JSON.stringify({type: 'result', result: {conversationId, turnId, attemptId: 'a1', reply: {text: 'Use the guide.', sources: []}}})}\n`);
        });
      });
      return;
    }
    res.writeHead(404);
    res.end();
  });
  return {server, gates, tiers};
}

async function startPair(t, overrides = {}) {
  const dir = temporary();
  const worker = fakeWorker();
  await new Promise((resolve) => worker.server.listen(0, '127.0.0.1', resolve));
  const workerUrl = `http://127.0.0.1:${worker.server.address().port}`;
  const configPath = path.join(dir, 'gateway.config.local.json');
  fs.writeFileSync(configPath, JSON.stringify({
    listenHost: '127.0.0.1', listenPort: 0, allowedHosts: ['omega-agent.example'], allowedOrigins: [ORIGIN],
    stateFile: path.join(dir, 'state.json'), open: true, openUntil: '', trustedProxies: ['127.0.0.1'],
    clientIpHeader: 'x-test-ip', countryMode: 'header', countryHeader: 'x-test-country', countryAllow: ['US'],
    agent: {upstreamUrls: [workerUrl]}, limits: {...LIMITS, queueMax: 10, queueMaxWaitSeconds: 300}, ...overrides,
  }));
  const config = loadGatewayConfig(configPath, {WIKI_AI_AGENT_API_KEY: API_KEY, WIKI_AI_VISITOR_SECRET: 'v'.repeat(40)});
  const gateway = await startGateway(config, {port: 0});
  await gateway.scheduler.pollAll();
  t.after(() => {
    gateway.closeAllConnections();
    gateway.close();
    worker.server.closeAllConnections();
    worker.server.close();
  });
  return {gateway, port: gateway.address().port, worker};
}

const visitorHeaders = (ip, country = 'US') => ({Origin: ORIGIN, 'x-test-ip': ip, 'x-test-country': country});

async function newChat(port, ip) {
  const session = await request(port, {method: 'POST', pathname: '/api/wiki-ai/agent/sessions', headers: visitorHeaders(ip)});
  assert.equal(session.status, 201);
  return {token: session.headers['x-wiki-ai-visitor'], conversationId: JSON.parse(session.text).conversationId};
}

function chat(port, ip, {token, conversationId}, extra = {}) {
  return request(port, {
    method: 'POST', pathname: '/api/wiki-ai/agent/chat',
    headers: {...visitorHeaders(ip), 'Content-Type': 'application/json', 'X-Wiki-AI-Visitor': token, ...extra},
    body: JSON.stringify({conversationId, turnId: `turn${Math.random().toString(16).slice(2, 10)}`, message: 'Where do images go?'}),
  });
}

async function until(check) {
  for (let index = 0; index < 200; index += 1) {
    if (check()) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  throw new Error('timed out');
}

test('availability reports open, closed and busy with browser caching', async (t) => {
  const {port, gateway} = await startPair(t);
  const open = await request(port, {pathname: '/api/wiki-ai/availability', headers: visitorHeaders('1.1.1.1')});
  assert.deepEqual(JSON.parse(open.text), {enabled: true, state: 'open', waitSeconds: 0, supportEmailNotice: false});
  assert.equal(open.headers['cache-control'], 'private, max-age=15');
  assert.equal(open.headers['cdn-cache-control'], 'no-store');
  const closed = await request(port, {pathname: '/api/wiki-ai/availability', headers: visitorHeaders('2.2.2.2', 'DE')});
  assert.deepEqual(JSON.parse(closed.text), {enabled: false, state: 'closed'});
  const health = JSON.parse((await request(port, {pathname: '/healthz'})).text);
  assert.equal(health.ready, true);
  assert.equal(health.pressure, 'clear');
  assert.equal(health.limit, 1);
  assert.equal((await request(port, {pathname: '/metrics'})).status, 404, '/metrics is not served through the trusted proxy');
  gateway.scheduler.stop();
});

test('a second chat waits in line, sees its place, and streams when a slot frees', async (t) => {
  const {port, worker} = await startPair(t);
  const first = chat(port, '1.1.1.1', await newChat(port, '1.1.1.1'));
  await until(() => worker.gates.length === 1);
  const second = chat(port, '3.3.3.3', await newChat(port, '3.3.3.3'), {'X-Wiki-AI-Features': 'queue'});
  const availability = JSON.parse((await request(port, {pathname: '/api/wiki-ai/availability', headers: visitorHeaders('4.4.4.4')})).text);
  assert.equal(availability.state, 'open');
  assert.ok(availability.waitSeconds > 0);
  worker.gates.shift()();
  const firstText = (await first).text;
  assert.match(firstText, /"type":"result"/);
  assert.match(firstText, /"type":"quota"/);
  await until(() => worker.gates.length === 1);
  worker.gates.shift()();
  const lines = (await second).text.trim().split('\n').map((line) => JSON.parse(line));
  assert.equal(lines[0].type, 'activity');
  assert.equal(lines[0].label, 'Waiting for a free assistant');
  assert.match(lines[0].description, /number 1 in line/);
  assert.deepEqual(lines[1], {type: 'queue', position: 1, waitSeconds: lines[1].waitSeconds});
  assert.ok(lines.some((line) => line.type === 'queue' && line.position === 0));
  assert.ok(lines.some((line) => line.type === 'quota'));
  assert.equal(lines.at(-1).type, 'result');
  assert.deepEqual(worker.tiers, ['0', '0']);
});

test('a chat started while others still wait carries the load tier to the worker', async (t) => {
  const {port, worker} = await startPair(t, {
    limits: {...LIMITS, queueMax: 10, queueMaxWaitSeconds: 300, tier1WaitSeconds: 1, tier2WaitSeconds: 2},
  });
  const first = chat(port, '1.1.1.1', await newChat(port, '1.1.1.1'));
  await until(() => worker.gates.length === 1);
  const second = chat(port, '3.3.3.3', await newChat(port, '3.3.3.3'));
  const third = chat(port, '5.5.5.5', await newChat(port, '5.5.5.5'));
  await new Promise((resolve) => setTimeout(resolve, 50));
  worker.gates.shift()();
  await first;
  await until(() => worker.gates.length === 1);
  worker.gates.shift()();
  await second;
  await until(() => worker.gates.length === 1);
  worker.gates.shift()();
  await third;
  assert.deepEqual(worker.tiers, ['0', '2', '0']);
});

test('the rollout moves to the next stage only after a held day with passing gates', () => {
  const dir = temporary();
  const configPath = path.join(dir, 'gateway.config.local.json');
  fs.writeFileSync(configPath, JSON.stringify({stateFile: path.join(dir, 'state.json'), countryAllow: ['US'], open: true}));
  const start = Date.parse('2026-12-05T00:00:00Z');
  const minute = (offset, extra = {}) => JSON.stringify({
    ts: new Date(start + offset * 60000).toISOString(), counts: {chat_completed: 1, availability_open: 10},
    chatSeconds: [20], queueSeconds: [], signals: {llmCalls: 10, llmRateLimited: 0, loopP99: 50}, ...extra,
  });
  const day = Array.from({length: 24 * 60}, (_, offset) => minute(offset)).join('\n');
  fs.writeFileSync(path.join(dir, 'metrics.jsonl'), `${day}\n`);

  const first = rollout('status', {config: configPath, hours: 24, now: start});
  assert.equal(first.stage.number, 1);
  assert.equal(first.ready, false);
  assert.match(first.blockers.join(' '), /held 0.0 h/);

  const later = start + 24 * 3600000 + 60000;
  const ready = rollout('advance', {config: configPath, hours: 24, now: later});
  assert.equal(ready.ready, true);
  assert.equal(ready.applied, false, 'advance only reports without --apply');
  const applied = rollout('advance', {config: configPath, hours: 24, now: later, apply: true});
  assert.equal(applied.applied, true);
  assert.deepEqual(JSON.parse(fs.readFileSync(configPath, 'utf8')).countryAllow, ['US', 'GB', 'CA', 'AU', 'IN', 'JP']);
  assert.ok(fs.readdirSync(dir).some((name) => name.startsWith('gateway.config.local.json.before-rollout-')));

  const slow = Array.from({length: 24 * 60}, (_, offset) => minute(24 * 60 + offset, {chatSeconds: [60]})).join('\n');
  fs.writeFileSync(path.join(dir, 'metrics.jsonl'), `${slow}\n`);
  const blocked = rollout('advance', {config: configPath, hours: 24, now: later + 24 * 3600000 + 60000, apply: true, confirmEuPrivacy: true});
  assert.equal(blocked.applied, false);
  assert.match(blocked.blockers.join(' '), /chat p95 60 s/);
  const unconfirmed = rollout('status', {config: configPath, hours: 24, now: later + 24 * 3600000 + 60000});
  assert.match(unconfirmed.blockers.join(' '), /--confirm-eu-privacy/);
});

test('/metrics answers on the bound address from a direct client', async (t) => {
  const {port} = await startPair(t, {trustedProxies: ['10.9.9.9']});
  const response = await request(port, {pathname: '/metrics'});
  assert.equal(response.status, 200);
  const body = JSON.parse(response.text);
  assert.equal(body.scheduler.limit, 1);
  assert.equal(body.availability.state, 'open');
  assert.equal(typeof body.lastMinute.chatP95Ms, 'number');
  const viaPublicName = await request(port, {pathname: '/metrics', headers: {Host: 'omega-agent.example'}});
  assert.equal(viaPublicName.status, 404);
});
