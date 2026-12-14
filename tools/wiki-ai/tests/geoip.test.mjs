import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {createRequire} from 'node:module';
import {after, before, describe, it} from 'node:test';
import {fileURLToPath} from 'node:url';
import {buildCountryFixture} from './countryFixture.cjs';

const require = createRequire(import.meta.url);
const {lookupCountry, databaseInfo, MAX_DATABASE_BYTES} = require('../mmdbCountry.cjs');
const {SUGGESTED_LIMITS, composePolicy, countryAllowed, inspectClient, normalizeIp} = require('../gatewayPolicy.cjs');
const {loadGatewayConfig, startGateway} = require('../gateway.cjs');

const SECRET = 'test-visitor-secret-0123456789abcdef';
const AGENT_KEY = 'geoip-test-agent-key';
const RUNTIME = {
  visitorSecret: SECRET,
  agentReady: true,
  upstreamLoopback: true,
  listenHost: '127.0.0.1',
};
const ENTRIES = [
  {ip: '203.0.113.10', iso: 'CN', geoname: 1814991, registered: 'US'},
  {ip: '203.0.113.20', iso: 'US', geoname: 6252001, registered: 'CN'},
  {ip: '203.0.113.30', iso: 'JP', geoname: 1861060, registered: 'JP'},
  {ip: '203.0.113.40', iso: 'ZZ', geoname: 1, registered: 'US'},
  {ip: '203.0.113.50', iso: 'CN', shape: 'registered-only', registered: 'CN'},
  {ip: '203.0.113.60', iso: 'US', storedIso: 'us', geoname: 6252001, registered: 'CN'},
  {ip: '2001:db8:1::10', iso: 'CN', geoname: 1814991, registered: 'US'},
  {ip: '2001:db8:2::10', iso: 'US', geoname: 6252001, registered: 'CN'},
  {ip: '2001:db8:3::10', iso: 'DE', geoname: 2921044, eu: true, registered: 'DE'},
];

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-ai-geoip-'));
const databasePath = path.join(temp, 'country.mmdb');
let stack;

function writeDatabase(file, entries = ENTRIES, options) {
  fs.writeFileSync(file, buildCountryFixture(entries, options));
  return file;
}

function policy(extra = {}) {
  return composePolicy(
    {
      open: true,
      emergencyClosed: false,
      supportEmailNotice: false,
      trustedProxies: ['127.0.0.1'],
      clientIpHeader: 'X-Client-Ip',
      countryMode: 'geoip',
      countryHeader: '',
      geoipDatabase: databasePath,
      countryAllow: ['CN', 'US'],
      allowedOrigins: ['https://wiki.seeedstudio.com'],
      limits: SUGGESTED_LIMITS,
      ...extra,
    },
    RUNTIME,
  );
}

function clientRequest(peer, headers) {
  return {socket: {remoteAddress: peer}, headers};
}

function listen(server) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server.address().port));
  });
}

function close(server) {
  if (server && server.store && typeof server.store.close === 'function') {
    server.store.close();
    server.store = null;
  }
  return new Promise((resolve) => {
    if (!server || !server.listening) {
      resolve();
      return;
    }
    server.close(() => resolve());
  });
}

function answerWorkerProbe(req, res) {
  const pathOnly = String(req.url || '').split('?')[0];
  if (req.method === 'GET' && pathOnly === '/api/v1/load') {
    res.writeHead(404, {'Content-Type': 'application/json'});
    res.end('{}');
    return true;
  }
  if (req.method === 'GET' && pathOnly === '/healthz') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({status: 'ok'}));
    return true;
  }
  return false;
}

function httpRequest({port, method = 'GET', requestPath = '/', headers = {}, body = null}) {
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

async function boot(extra = {}) {
  const fake = http.createServer((req, res) => {
    if (answerWorkerProbe(req, res)) {
      return;
    }
    req.resume();
    res.writeHead(201, {
      'Content-Type': 'application/json',
      'X-Wiki-Conversation-Token': 'geoip-test-token',
    });
    res.end(JSON.stringify({conversationId: 'conv_geoip', expiresAt: '2099-01-01T00:00:00.000Z'}));
  });
  const fakePort = await listen(fake);
  const stateFile = path.join(temp, `state-${Math.random().toString(16).slice(2)}.json`);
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
        upstreamUrl: `http://127.0.0.1:${fakePort}`,
        apiKey: AGENT_KEY,
        feedbackWrite: false,
        supportWrite: false,
      },
      policy: policy(extra),
    },
    {host: '127.0.0.1', port: 0},
  );
  return {server, fake, stateFile, port: server.address().port};
}

describe('local GeoIP country gate', {concurrency: false}, () => {
  before(() => {
    writeDatabase(databasePath);
  });

  after(async () => {
    if (stack) {
      await close(stack.server);
      await close(stack.fake);
    }
    fs.rmSync(temp, {recursive: true, force: true});
  });

  it('reads IPv4 and IPv6 countries from a local MMDB and ignores other fields', () => {
    for (const recordSize of [24, 28, 32]) {
      const file = writeDatabase(path.join(temp, `country-${recordSize}.mmdb`), ENTRIES, {recordSize});
      const info = databaseInfo(file);
      assert.equal(info.recordSize, recordSize);
      assert.equal(info.ipVersion, 6);
      assert.equal(info.major, 2);
      assert.equal(info.databaseType, 'WikiAI-Country-Test');
      assert.equal(lookupCountry(file, '203.0.113.10'), 'CN');
      assert.equal(lookupCountry(file, '203.0.113.20'), 'US');
      assert.equal(lookupCountry(file, '203.0.113.30'), 'JP');
      assert.equal(lookupCountry(file, '203.0.113.60'), 'US');
      assert.equal(lookupCountry(file, '2001:db8:1::10'), 'CN');
      assert.equal(lookupCountry(file, '2001:0db8:0001:0000:0000:0000:0000:0010'), 'CN');
      assert.equal(lookupCountry(file, '2001:db8:3::10'), 'DE');
      assert.equal(lookupCountry(file, '::ffff:203.0.113.10'), 'CN');
      assert.equal(lookupCountry(file, '0:0:0:0:0:ffff:cb00:710a'), 'CN');
    }
    const wide = writeDatabase(path.join(temp, 'country-wide.mmdb'), ENTRIES, {recordSize: 24, gapBytes: 530000});
    assert.equal(lookupCountry(wide, '203.0.113.10'), 'CN');
    assert.equal(lookupCountry(wide, '2001:db8:2::10'), 'US');
  });

  it('denies unknown, invalid, reserved, and non-country records', () => {
    assert.equal(lookupCountry(databasePath, '203.0.113.40'), '');
    assert.equal(lookupCountry(databasePath, '203.0.113.50'), '');
    assert.equal(lookupCountry(databasePath, '198.51.100.10'), '');
    assert.equal(lookupCountry(databasePath, '192.0.2.87'), '');
    assert.equal(lookupCountry(databasePath, '8.8.8.8'), '');
    assert.equal(lookupCountry(databasePath, '::1'), '');
    assert.equal(lookupCountry(databasePath, 'not-an-ip'), '');
    assert.equal(lookupCountry(databasePath, '203.0.113.10, 203.0.113.20'), '');
    assert.equal(lookupCountry(databasePath, '2001:db8:1::10%eth0'), '');
    assert.equal(lookupCountry(databasePath, ''), '');
    assert.equal(lookupCountry('', '203.0.113.10'), '');
    assert.equal(lookupCountry('https://example.com/country.mmdb', '203.0.113.10'), '');
  });

  it('fails closed when the database is missing, corrupt, too large, or replaced', () => {
    const missing = path.join(temp, 'missing.mmdb');
    assert.equal(lookupCountry(missing, '203.0.113.10'), '');
    assert.equal(databaseInfo(missing), null);
    writeDatabase(missing);
    assert.equal(lookupCountry(missing, '203.0.113.10'), 'CN');

    const corrupt = path.join(temp, 'corrupt.mmdb');
    fs.writeFileSync(corrupt, Buffer.from('this is not a maxmind database'));
    assert.equal(lookupCountry(corrupt, '203.0.113.10'), '');
    assert.equal(databaseInfo(corrupt), null);

    const huge = path.join(temp, 'huge.mmdb');
    const handle = fs.openSync(huge, 'w');
    fs.ftruncateSync(handle, MAX_DATABASE_BYTES + 1);
    fs.closeSync(handle);
    assert.equal(lookupCountry(huge, '203.0.113.10'), '');
    assert.equal(lookupCountry(temp, '203.0.113.10'), '');

    const reload = path.join(temp, 'reload.mmdb');
    writeDatabase(reload, [{ip: '203.0.113.10', iso: 'CN', geoname: 1814991, registered: 'US'}]);
    assert.equal(lookupCountry(reload, '203.0.113.10'), 'CN');
    writeDatabase(reload, [{ip: '203.0.113.10', iso: 'US', geoname: 6252001, registered: 'CN'}]);
    const future = new Date(Date.now() + 5000);
    fs.utimesSync(reload, future, future);
    assert.equal(lookupCountry(reload, '203.0.113.10'), 'US');
  });

  it('does not call an external address lookup API', () => {
    const root = path.dirname(fileURLToPath(new URL('../mmdbCountry.cjs', import.meta.url)));
    const reader = fs.readFileSync(path.join(root, 'mmdbCountry.cjs'), 'utf8');
    const policySource = fs.readFileSync(path.join(root, 'gatewayPolicy.cjs'), 'utf8');
    assert.equal(/\bhttps?\.request\b|\bfetch\s*\(|geoip\.maxmind\.com|ip-api\.com|ipinfo\.io/.test(reader), false);
    assert.equal(/\bhttps?\.request\b|\bfetch\s*\(/.test(policySource), false);
  });

  it('keeps GeoIP policy strict without requiring a country header', () => {
    const ready = policy();
    assert.equal(ready.countryMode, 'geoip');
    assert.equal(ready.countryHeader, '');
    assert.equal(ready.complete, true);
    assert.equal(ready.effectiveOpen, true);
    assert.equal(policy({geoipDatabase: path.join(temp, 'not-created-yet.mmdb')}).complete, true);
    assert.equal(policy({geoipDatabase: ''}).complete, false);
    assert.equal(policy({geoipDatabase: 'country.mmdb'}).complete, false);
    assert.equal(policy({geoipDatabase: 'https://download.db-ip.com/free/country.mmdb'}).complete, false);
    assert.equal(policy({geoipDatabase: '\\\\files\\share\\country.mmdb'}).complete, false);
    assert.equal(policy({countryMode: 'header', countryHeader: ''}).complete, false);
    assert.equal(policy({countryMode: 'header', countryHeader: 'X-Client-Country', geoipDatabase: ''}).complete, true);
    assert.equal(policy({trustedProxies: []}).complete, false);
    assert.equal(policy({clientIpHeader: ''}).complete, false);
    assert.equal(policy({clientIpHeader: 'X-Forwarded-For'}).complete, false);
    assert.equal(policy({countryAllow: []}).complete, false);
    assert.equal(policy({countryHeader: 'X-Client-Ip'}).complete, false);
    assert.equal(policy({countryMode: 'web'}).complete, false);
    assert.equal(policy({open: false}).effectiveOpen, false);
    assert.equal(policy({emergencyClosed: true}).effectiveOpen, false);
    const windowsPath = path.win32.join('C:\\geoip', 'country.mmdb');
    assert.equal(policy({geoipDatabase: windowsPath}).geoipDatabase, windowsPath);
    assert.equal(normalizeIp('::ffff:127.0.0.1'), '127.0.0.1');
    assert.equal(normalizeIp('2001:0db8:0001::10'), normalizeIp('2001:db8:1:0:0:0:0:10'));
  });

  it('queries only a single client IP from a trusted proxy', () => {
    const openPolicy = policy();
    const allowed = inspectClient(
      clientRequest('127.0.0.1', {
        'x-client-ip': '203.0.113.10',
        'x-client-country': 'JP',
        'cf-ipcountry': 'DE',
        'x-forwarded-for': '192.0.2.87',
      }),
      openPolicy,
    );
    assert.equal(allowed.trusted, true);
    assert.equal(allowed.ip, '203.0.113.10');
    assert.equal(allowed.country, 'CN');
    assert.equal(countryAllowed(openPolicy, allowed), true);

    const ipv6 = inspectClient(
      clientRequest('::ffff:127.0.0.1', {'x-client-ip': '2001:0db8:0001:0000:0000:0000:0000:0010'}),
      openPolicy,
    );
    assert.equal(ipv6.trusted, true);
    assert.equal(ipv6.country, 'CN');
    assert.equal(countryAllowed(openPolicy, ipv6), true);

    const blockedCountry = inspectClient(
      clientRequest('127.0.0.1', {
        'x-client-ip': '203.0.113.30',
        'x-client-country': 'CN',
        'x-forwarded-for': '203.0.113.10',
      }),
      openPolicy,
    );
    assert.equal(blockedCountry.country, 'JP');
    assert.equal(countryAllowed(openPolicy, blockedCountry), false);

    const untrusted = inspectClient(
      clientRequest('192.0.2.8', {'x-client-ip': '203.0.113.10', 'x-client-country': 'CN'}),
      openPolicy,
    );
    assert.deepEqual(untrusted, {trusted: false, ip: '192.0.2.8', country: ''});
    assert.equal(countryAllowed(openPolicy, untrusted), false);

    const listed = inspectClient(clientRequest('127.0.0.1', {'x-client-ip': '203.0.113.10, 198.51.100.8'}), openPolicy);
    assert.equal(listed.ip, '');
    assert.equal(listed.country, '');
    const invalid = inspectClient(clientRequest('127.0.0.1', {'x-client-ip': '999.1.1.1'}), openPolicy);
    assert.equal(invalid.country, '');

    const cdn = policy({clientIpHeader: 'X-Client-Real-Ip'});
    const realClient = inspectClient(
      clientRequest('127.0.0.1', {
        'x-client-real-ip': '203.0.113.20',
        'x-forwarded-for': '203.0.113.10',
        'x-client-country': 'CN',
      }),
      cdn,
    );
    assert.equal(realClient.ip, '203.0.113.20');
    assert.equal(realClient.country, 'US');
    const cdnNode = inspectClient(
      clientRequest('127.0.0.1', {
        'x-client-real-ip': '203.0.113.30',
        'x-forwarded-for': '203.0.113.10',
      }),
      cdn,
    );
    assert.equal(cdnNode.country, 'JP');
    assert.equal(countryAllowed(cdn, cdnNode), false);

    const headerMode = policy({
      countryMode: 'header',
      countryHeader: 'X-Client-Country',
    });
    const fromHeader = inspectClient(
      clientRequest('127.0.0.1', {'x-client-ip': '203.0.113.30', 'x-client-country': 'cn'}),
      headerMode,
    );
    assert.equal(fromHeader.country, 'CN');
    assert.equal(countryAllowed(headerMode, fromHeader), true);
    const blankHeader = inspectClient(
      clientRequest('127.0.0.1', {'x-client-ip': '203.0.113.10', 'x-client-country': ''}),
      headerMode,
    );
    assert.equal(blankHeader.country, '');

    const missingDb = policy({geoipDatabase: path.join(temp, 'absent.mmdb')});
    const forged = inspectClient(
      clientRequest('127.0.0.1', {'x-client-ip': '203.0.113.10', 'x-client-country': 'CN', 'cf-ipcountry': 'US'}),
      missingDb,
    );
    assert.equal(forged.country, '');
    assert.equal(countryAllowed(missingDb, forged), false);
    assert.equal(countryAllowed(policy({emergencyClosed: true}), allowed), false);
  });

  it('serves GeoIP decisions over the gateway and keeps user responses uncacheable', async () => {
    stack = await boot();
    const allowed = await httpRequest({
      port: stack.port,
      requestPath: '/api/wiki-ai/availability',
      headers: {
        'X-Client-Ip': '203.0.113.10',
        'X-Client-Country': 'JP',
        'CF-IPCountry': 'DE',
        'X-Forwarded-For': '192.0.2.87',
      },
    });
    assert.deepEqual(JSON.parse(allowed.body), {enabled: true, state: 'open', waitSeconds: 0, supportEmailNotice: false});
    assert.equal(allowed.headers['cache-control'], 'private, max-age=15');
    assert.equal(allowed.headers['cdn-cache-control'], 'no-store');
    assert.equal(allowed.headers['surrogate-control'], 'no-store');

    const session = await httpRequest({
      port: stack.port,
      method: 'POST',
      requestPath: '/api/wiki-ai/agent/sessions',
      headers: {'X-Client-Ip': '2001:db8:1::10', 'X-Client-Country': 'ZZ'},
      body: {},
    });
    assert.equal(session.status, 201);
    assert.equal(session.headers['cache-control'], 'private, no-store');
    assert.equal(session.body.includes(AGENT_KEY), false);

    const forged = await httpRequest({
      port: stack.port,
      method: 'POST',
      requestPath: '/api/wiki-ai/agent/sessions',
      headers: {
        'X-Client-Ip': '203.0.113.30',
        'X-Client-Country': 'CN',
        'X-Forwarded-For': '203.0.113.10',
      },
      body: {},
    });
    assert.equal(forged.status, 403);
    assert.equal(JSON.parse(forged.body).error.code, 'closed');
    assert.equal(forged.headers['cache-control'], 'private, no-store');

    const outside = await boot({trustedProxies: ['192.0.2.10']});
    try {
      const spoofed = await httpRequest({
        port: outside.port,
        requestPath: '/api/wiki-ai/availability',
        headers: {'X-Client-Ip': '203.0.113.10', 'X-Client-Country': 'CN'},
      });
      assert.deepEqual(JSON.parse(spoofed.body), {enabled: false, state: 'closed'});
    } finally {
      await close(outside.server);
      await close(outside.fake);
    }

    const closedDb = await boot({geoipDatabase: path.join(temp, 'does-not-exist.mmdb')});
    try {
      const denied = await httpRequest({
        port: closedDb.port,
        requestPath: '/api/wiki-ai/availability',
        headers: {'X-Client-Ip': '203.0.113.10', 'CF-IPCountry': 'CN', 'X-Client-Country': 'US'},
      });
      assert.deepEqual(JSON.parse(denied.body), {enabled: false, state: 'closed'});
    } finally {
      await close(closedDb.server);
      await close(closedDb.fake);
    }
  });

  it('closes a GeoIP gateway immediately when emergencyClosed is set', async () => {
    const fake = http.createServer((req, res) => {
      if (answerWorkerProbe(req, res)) {
        return;
      }
      req.resume();
      res.writeHead(201, {'Content-Type': 'application/json', 'X-Wiki-Conversation-Token': 'geoip-test-token'});
      res.end(JSON.stringify({conversationId: 'conv_geoip', expiresAt: '2099-01-01T00:00:00.000Z'}));
    });
    const fakePort = await listen(fake);
    const dir = fs.mkdtempSync(path.join(temp, 'policy-'));
    const configPath = path.join(dir, 'gateway.config.json');
    const written = {
      listenHost: '127.0.0.1',
      listenPort: 9,
      allowedHosts: ['omega-agent.seeed.cc'],
      allowedOrigins: ['https://wiki.seeedstudio.com'],
      stateFile: path.join(dir, 'state.json'),
      visitorTtlSeconds: 3600,
      open: true,
      emergencyClosed: false,
      supportEmailNotice: false,
      trustedProxies: ['127.0.0.1'],
      clientIpHeader: 'X-Client-Real-Ip',
      countryMode: 'geoip',
      countryHeader: '',
      geoipDatabase: databasePath,
      countryAllow: ['CN'],
      agent: {upstreamUrl: `http://127.0.0.1:${fakePort}`, feedbackEnabled: false, supportEnabled: false},
      limits: SUGGESTED_LIMITS,
    };
    fs.writeFileSync(configPath, JSON.stringify(written));
    const loaded = loadGatewayConfig(configPath, {
      WIKI_AI_AGENT_API_KEY: AGENT_KEY,
      WIKI_AI_VISITOR_SECRET: SECRET,
    });
    const server = await startGateway(loaded, {host: '127.0.0.1', port: 0});
    try {
      const opened = await httpRequest({
        port: server.address().port,
        requestPath: '/api/wiki-ai/availability',
        headers: {'X-Client-Real-Ip': '203.0.113.10', 'X-Forwarded-For': '192.0.2.87', 'X-Client-Country': 'US'},
      });
      assert.equal(JSON.parse(opened.body).enabled, true);
      written.emergencyClosed = true;
      fs.writeFileSync(configPath, JSON.stringify(written));
      const closed = await httpRequest({
        port: server.address().port,
        requestPath: '/api/wiki-ai/availability',
        headers: {'X-Client-Real-Ip': '203.0.113.10', 'X-Client-Country': 'CN'},
      });
      assert.deepEqual(JSON.parse(closed.body), {enabled: false, state: 'closed'});
      const denied = await httpRequest({
        port: server.address().port,
        method: 'POST',
        requestPath: '/api/wiki-ai/agent/chat',
        headers: {'X-Client-Real-Ip': '::ffff:203.0.113.10'},
        body: {conversationId: 'conv_geoip', turnId: 'turn_geoip', message: 'Hi'},
      });
      assert.equal(denied.status, 403);
      assert.equal(JSON.parse(denied.body).error.code, 'closed');
    } finally {
      await close(server);
      await close(fake);
    }
  });

  it('requires an exact client IP when the allow list is present', () => {
    const listed = policy({
      countryMode: 'header',
      countryHeader: 'X-Client-Country',
      clientIpAllow: ['203.0.113.10', '2001:db8::1', '::ffff:203.0.113.20'],
    });
    assert.equal(listed.complete, true);
    assert.deepEqual(listed.clientIpAllow, ['203.0.113.10', '2001:db8:0:0:0:0:0:1', '203.0.113.20']);
    const allowed = inspectClient(
      clientRequest('127.0.0.1', {'x-client-ip': '203.0.113.10', 'x-client-country': 'cn'}),
      listed,
    );
    assert.equal(countryAllowed(listed, allowed), true);
    const equivalent = inspectClient(
      clientRequest('127.0.0.1', {
        'x-client-ip': '2001:0db8:0000:0000:0000:0000:0000:0001',
        'x-client-country': 'CN',
      }),
      listed,
    );
    assert.equal(countryAllowed(listed, equivalent), true);
    const mapped = inspectClient(
      clientRequest('127.0.0.1', {'x-client-ip': '::ffff:203.0.113.20', 'x-client-country': 'CN'}),
      listed,
    );
    assert.equal(mapped.ip, '203.0.113.20');
    assert.equal(countryAllowed(listed, mapped), true);
    const sameCountry = inspectClient(
      clientRequest('127.0.0.1', {'x-client-ip': '203.0.113.99', 'x-client-country': 'CN'}),
      listed,
    );
    assert.equal(sameCountry.country, 'CN');
    assert.equal(countryAllowed(listed, sameCountry), false);
    const wrongCountry = inspectClient(
      clientRequest('127.0.0.1', {'x-client-ip': '203.0.113.10', 'x-client-country': 'JP'}),
      listed,
    );
    assert.equal(countryAllowed(listed, wrongCountry), false);
    const forged = inspectClient(
      clientRequest('127.0.0.1', {
        'x-client-ip': '198.51.100.8',
        'x-forwarded-for': '203.0.113.10',
        'x-client-country': 'CN',
      }),
      listed,
    );
    assert.equal(countryAllowed(listed, forged), false);
    const untrusted = inspectClient(
      clientRequest('192.0.2.8', {'x-client-ip': '203.0.113.10', 'x-client-country': 'CN'}),
      listed,
    );
    assert.equal(countryAllowed(listed, untrusted), false);
    const multiple = inspectClient(
      clientRequest('127.0.0.1', {'x-client-ip': '203.0.113.10, 198.51.100.8', 'x-client-country': 'CN'}),
      listed,
    );
    assert.equal(countryAllowed(listed, multiple), false);
    assert.equal(countryAllowed(policy({emergencyClosed: true, clientIpAllow: ['203.0.113.10']}), allowed), false);
    assert.equal(policy().clientIpAllow.length, 0);
    assert.equal(policy({clientIpAllow: []}).complete, true);
    assert.equal(countryAllowed(policy({clientIpAllow: []}), allowed), true);
    for (const clientIpAllow of ['203.0.113.10', ['203.0.113.10/32'], ['not-an-ip'], ['203.0.113.10', 'bad'], [203], {'203.0.113.10': true}]) {
      const broken = policy({clientIpAllow});
      assert.equal(broken.clientIpAllowOk, false);
      assert.equal(broken.complete, false);
      assert.equal(broken.effectiveOpen, false);
      assert.equal(countryAllowed(broken, allowed), false);
    }
  });

  it('applies the client IP allow list to availability and business routes', async () => {
    const restricted = await boot({
      clientIpAllow: ['203.0.113.10'],
    });
    try {
      const allowed = await httpRequest({
        port: restricted.port,
        requestPath: '/api/wiki-ai/availability',
        headers: {'X-Client-Ip': '::ffff:203.0.113.10', 'X-Client-Country': 'JP', 'X-Forwarded-For': '198.51.100.8'},
      });
      assert.deepEqual(JSON.parse(allowed.body), {enabled: true, state: 'open', waitSeconds: 0, supportEmailNotice: false});
      const other = await httpRequest({
        port: restricted.port,
        requestPath: '/api/wiki-ai/availability',
        headers: {'X-Client-Ip': '2001:db8:1::10', 'X-Client-Country': 'CN'},
      });
      assert.deepEqual(JSON.parse(other.body), {enabled: false, state: 'closed'});
      const session = await httpRequest({
        port: restricted.port,
        method: 'POST',
        requestPath: '/api/wiki-ai/agent/sessions',
        headers: {'X-Client-Ip': '203.0.113.10', 'X-Client-Country': 'US'},
        body: {},
      });
      assert.equal(session.status, 201);
      const denied = await httpRequest({
        port: restricted.port,
        method: 'POST',
        requestPath: '/api/wiki-ai/agent/chat',
        headers: {'X-Client-Ip': '203.0.113.20', 'X-Client-Country': 'CN', 'X-Forwarded-For': '203.0.113.10'},
        body: {conversationId: 'conv_geoip', turnId: 'turn_other', message: 'Hi'},
      });
      assert.equal(denied.status, 403);
      assert.equal(JSON.parse(denied.body).error.code, 'closed');
    } finally {
      await close(restricted.server);
      await close(restricted.fake);
    }

    const outside = await boot({
      trustedProxies: ['192.0.2.10'],
      clientIpAllow: ['203.0.113.10'],
    });
    try {
      const spoofed = await httpRequest({
        port: outside.port,
        requestPath: '/api/wiki-ai/availability',
        headers: {'X-Client-Ip': '203.0.113.10', 'X-Client-Country': 'CN'},
      });
      assert.deepEqual(JSON.parse(spoofed.body), {enabled: false, state: 'closed'});
    } finally {
      await close(outside.server);
      await close(outside.fake);
    }

    const limited = await boot({
      countryMode: 'header',
      countryHeader: 'X-Client-Country',
      clientIpAllow: ['203.0.113.10'],
      limits: {...SUGGESTED_LIMITS, ipRequestsPerMinute: 1},
    });
    try {
      const first = await httpRequest({
        port: limited.port,
        method: 'POST',
        requestPath: '/api/wiki-ai/agent/sessions',
        headers: {'X-Client-Ip': '203.0.113.10', 'X-Client-Country': 'CN'},
        body: {},
      });
      assert.equal(first.status, 201);
      const second = await httpRequest({
        port: limited.port,
        method: 'POST',
        requestPath: '/api/wiki-ai/agent/sessions',
        headers: {'X-Client-Ip': '203.0.113.10', 'X-Client-Country': 'CN'},
        body: {},
      });
      assert.equal(second.status, 429);
      assert.equal(JSON.parse(second.body).error.code, 'rate_limited');
    } finally {
      await close(limited.server);
      await close(limited.fake);
    }
  });

  it('reloads the client IP allow list and keeps an invalid list closed', async () => {
    const fake = http.createServer((req, res) => {
      if (answerWorkerProbe(req, res)) {
        return;
      }
      req.resume();
      res.writeHead(201, {'Content-Type': 'application/json', 'X-Wiki-Conversation-Token': 'geoip-test-token'});
      res.end(JSON.stringify({conversationId: 'conv_geoip', expiresAt: '2099-01-01T00:00:00.000Z'}));
    });
    const fakePort = await listen(fake);
    const dir = fs.mkdtempSync(path.join(temp, 'allow-'));
    const configPath = path.join(dir, 'gateway.config.json');
    const written = {
      listenHost: '127.0.0.1',
      listenPort: 9,
      allowedHosts: ['omega-agent.seeed.cc'],
      allowedOrigins: ['https://wiki.seeedstudio.com'],
      stateFile: path.join(dir, 'state.json'),
      visitorTtlSeconds: 3600,
      open: true,
      emergencyClosed: false,
      supportEmailNotice: false,
      trustedProxies: ['127.0.0.1'],
      clientIpHeader: 'X-Client-Ip',
      clientIpAllow: ['203.0.113.10'],
      countryMode: 'header',
      countryHeader: 'X-Client-Country',
      countryAllow: ['CN'],
      agent: {upstreamUrl: `http://127.0.0.1:${fakePort}`, feedbackEnabled: false, supportEnabled: false},
      limits: SUGGESTED_LIMITS,
    };
    fs.writeFileSync(configPath, JSON.stringify(written));
    const loaded = loadGatewayConfig(configPath, {
      WIKI_AI_AGENT_API_KEY: AGENT_KEY,
      WIKI_AI_VISITOR_SECRET: SECRET,
    });
    const server = await startGateway(loaded, {host: '127.0.0.1', port: 0});
    const port = server.address().port;
    try {
      const allowed = await httpRequest({
        port,
        requestPath: '/api/wiki-ai/availability',
        headers: {'X-Client-Ip': '203.0.113.10', 'X-Client-Country': 'CN'},
      });
      assert.equal(JSON.parse(allowed.body).enabled, true);
      const other = await httpRequest({
        port,
        requestPath: '/api/wiki-ai/availability',
        headers: {'X-Client-Ip': '203.0.113.99', 'X-Client-Country': 'CN'},
      });
      assert.deepEqual(JSON.parse(other.body), {enabled: false, state: 'closed'});
      written.emergencyClosed = true;
      fs.writeFileSync(configPath, JSON.stringify(written));
      const emergency = await httpRequest({
        port,
        method: 'POST',
        requestPath: '/api/wiki-ai/agent/sessions',
        headers: {'X-Client-Ip': '203.0.113.10', 'X-Client-Country': 'CN'},
        body: {},
      });
      assert.equal(emergency.status, 403);
      written.emergencyClosed = false;
      written.clientIpAllow = ['203.0.113.10', 'not-an-ip'];
      fs.writeFileSync(configPath, JSON.stringify(written));
      const invalid = await httpRequest({
        port,
        requestPath: '/api/wiki-ai/availability',
        headers: {'X-Client-Ip': '203.0.113.10', 'X-Client-Country': 'CN'},
      });
      assert.deepEqual(JSON.parse(invalid.body), {enabled: false, state: 'closed'});
      const invalidChat = await httpRequest({
        port,
        method: 'POST',
        requestPath: '/api/wiki-ai/agent/chat',
        headers: {'X-Client-Ip': '203.0.113.10', 'X-Client-Country': 'CN'},
        body: {conversationId: 'conv_geoip', turnId: 'turn_invalid', message: 'Hi'},
      });
      assert.equal(invalidChat.status, 403);
    } finally {
      await close(server);
      await close(fake);
    }
  });
});
