import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {after, before, describe, it} from 'node:test';
import {streamChat} from '../../../src/components/WikiAI/api/client.mjs';
import {streamMock} from '../../../src/components/WikiAI/api/mock.mjs';
import {loadConfig, startProxy} from '../proxy.cjs';

const FAKE_KEY = 'poc-fake-key-18765';
let proxyPort = 0;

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

async function postChat(headers, body) {
  const payload = JSON.stringify(body);
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: proxyPort,
        path: '/api/wiki-ai/chat',
        method: 'POST',
        agent: false,
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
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
    req.end(payload);
  });
}

describe('local API proxy', {concurrency: false}, () => {
  let upstream;
  let proxy;
  let configPath;
  let upstreamRequests;
  let releaseHold;

  before(async () => {
    upstreamRequests = [];
    upstream = http.createServer((req, res) => {
      const chunks = [];
      req.on('data', (chunk) => chunks.push(chunk));
      req.on('end', () => {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        const record = {authorization: req.headers.authorization, body, closedEarly: false};
        upstreamRequests.push(record);
        req.on('close', () => {
          if (!res.writableEnded) {
            record.closedEarly = true;
          }
        });
        if (body.messages[0].content === 'hold') {
          res.writeHead(200, {'Content-Type': 'text/event-stream'});
          res.write('data: {"choices":[{"delta":{"content":"A"},"finish_reason":null}]}\n\n');
          releaseHold = () => {
            if (!res.writableEnded) {
              res.write('data: {"choices":[{"delta":{"content":"B"},"finish_reason":null}]}\n\n');
              res.write('data: [DONE]\n\n');
              res.end();
            }
          };
          return;
        }
        if (body.messages[0].content === 'status-401') {
          res.writeHead(401, {'Content-Type': 'application/json'});
          res.end(JSON.stringify({error: {message: 'unauthorized'}}));
          return;
        }
        if (body.messages[0].content === 'status-429') {
          res.writeHead(429, {'Content-Type': 'application/json'});
          res.end(JSON.stringify({error: {message: 'rate limited'}}));
          return;
        }
        if (body.messages[0].content === 'status-503') {
          res.writeHead(503, {'Content-Type': 'application/json'});
          res.end(JSON.stringify({error: {message: 'unavailable'}}));
          return;
        }
        res.writeHead(200, {'Content-Type': 'text/event-stream'});
        res.write('data: {"choices":[{"delta":{"content":"A"},"finish_reason":null}]}\n\n');
        setTimeout(() => {
          if (res.writableEnded) {
            return;
          }
          res.write('data: {"choices":[{"delta":{"content":"B"},"finish_reason":"stop"}]}\n\n');
          res.write('data: [DONE]\n\n');
          res.end();
        }, 350);
      });
    });
    const port = await listen(upstream);
    configPath = path.join(os.tmpdir(), `wiki-ai-proxy-${process.pid}.json`);
    fs.writeFileSync(
      configPath,
      JSON.stringify({
        upstreamUrl: `http://127.0.0.1:${port}/v1/chat/completions`,
        model: 'example-search',
        apiKey: FAKE_KEY,
        allowedOrigins: ['http://localhost:3000', 'http://127.0.0.1:3000'],
      }),
    );
    proxy = await startProxy(loadConfig(configPath, {}), {port: 0});
    proxyPort = proxy.address().port;
  });

  after(async () => {
    if (proxy) {
      await close(proxy);
    }
    if (upstream) {
      await close(upstream);
    }
    fs.rmSync(configPath, {force: true});
  });

  it('binds only to loopback and health returns no config details', async () => {
    const address = proxy.address();
    assert.equal(address.address, '127.0.0.1');
    assert.notEqual(address.port, 0);
    assert.equal(address.port, proxyPort);
    const health = await new Promise((resolve, reject) => {
      http.get({hostname: '127.0.0.1', port: proxyPort, path: '/health', agent: false}, (res) => {
        let body = '';
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => resolve({status: res.statusCode, body}));
      }).on('error', reject);
    });
    assert.equal(health.status, 200);
    assert.deepEqual(JSON.parse(health.body), {ok: true});
    assert.equal(health.body.includes(FAKE_KEY), false);
    assert.equal(health.body.includes('example-search'), false);
    assert.equal(health.body.includes('/v1/chat/completions'), false);
  });

  it('forwards SSE as it arrives and does not leak the key', async () => {
    const result = await postChat(
      {Origin: 'http://localhost:3000'},
      {messages: [{role: 'user', content: 'hello'}], model: 'evil-model', upstreamUrl: 'http://127.0.0.1:9/steal'},
    );
    assert.equal(result.status, 200);
    assert.match(result.headers['content-type'], /text\/event-stream/);
    assert.equal(result.body.includes('A'), true);
    assert.equal(result.body.includes('B'), true);
    assert.equal(result.body.includes(FAKE_KEY), false);
    assert.ok(result.times[1] - result.times[0] >= 200);
    const forwarded = upstreamRequests.at(-1);
    assert.equal(forwarded.authorization, `Bearer ${FAKE_KEY}`);
    assert.equal(forwarded.body.model, 'example-search');
    assert.equal(forwarded.body.stream, true);
    assert.deepEqual(forwarded.body.messages, [{role: 'user', content: 'hello'}]);
    assert.equal(Object.hasOwn(forwarded.body, 'upstreamUrl'), false);
  });

  it('forwards 401, 429, and 503 responses', async () => {
    for (const [content, status, message] of [
      ['status-401', 401, 'unauthorized'],
      ['status-429', 429, 'rate limited'],
      ['status-503', 503, 'unavailable'],
    ]) {
      const result = await postChat(
        {Origin: 'http://127.0.0.1:3000'},
        {messages: [{role: 'user', content}]},
      );
      assert.equal(result.status, status);
      assert.equal(JSON.parse(result.body).error.message, message);
      assert.equal(result.body.includes(FAKE_KEY), false);
    }
  });

  it('rejects a foreign origin, a foreign host, a large body, and an invalid question', async () => {
    const foreign = await postChat(
      {Origin: 'http://evil.example'},
      {messages: [{role: 'user', content: 'hello'}]},
    );
    assert.equal(foreign.status, 403);

    const badHost = await postChat(
      {Origin: 'http://localhost:3000', Host: 'evil.test'},
      {messages: [{role: 'user', content: 'hello'}]},
    );
    assert.equal(badHost.status, 403);

    const tooLong = await postChat(
      {Origin: 'http://localhost:3000'},
      {messages: [{role: 'user', content: 'a'.repeat(513)}]},
    );
    assert.equal(tooLong.status, 400);
    assert.equal(JSON.parse(tooLong.body).error.code, 'question_too_long');

    const blank = await postChat(
      {Origin: 'http://localhost:3000'},
      {messages: [{role: 'user', content: '   '}]},
    );
    assert.equal(blank.status, 400);

    const huge = await new Promise((resolve, reject) => {
      const payload = `{"messages":[{"role":"user","content":"${'x'.repeat(70 * 1024)}"}]}`;
      const req = http.request(
        {
          hostname: '127.0.0.1',
          port: proxyPort,
          path: '/api/wiki-ai/chat',
          method: 'POST',
          agent: false,
          headers: {
            Origin: 'http://localhost:3000',
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(payload),
          },
        },
        (res) => {
          res.resume();
          res.on('end', () => resolve(res.statusCode));
        },
      );
      req.on('error', reject);
      req.end(payload);
    });
    assert.equal(huge, 413);
  });

  it('answers an allowed preflight and rejects an open proxy path', async () => {
    const options = await new Promise((resolve, reject) => {
      const req = http.request(
        {
          hostname: '127.0.0.1',
          port: proxyPort,
          path: '/api/wiki-ai/chat',
          method: 'OPTIONS',
          agent: false,
          headers: {Origin: 'http://localhost:3000', 'Access-Control-Request-Method': 'POST'},
        },
        (res) => {
          res.resume();
          res.on('end', () => resolve({status: res.statusCode, origin: res.headers['access-control-allow-origin']}));
        },
      );
      req.on('error', reject);
      req.end();
    });
    assert.equal(options.status, 204);
    assert.equal(options.origin, 'http://localhost:3000');

    const missing = await new Promise((resolve, reject) => {
      http.get({hostname: '127.0.0.1', port: proxyPort, path: '/proxy?url=http://example.com', agent: false}, (res) => {
        res.resume();
        res.on('end', () => resolve(res.statusCode));
      }).on('error', reject);
    });
    assert.equal(missing, 404);
  });

  it('aborts the upstream request when the client disconnects', async () => {
    const beforeCount = upstreamRequests.length;
    await new Promise((resolve, reject) => {
      const payload = JSON.stringify({messages: [{role: 'user', content: 'hold'}]});
      const req = http.request(
        {
          hostname: '127.0.0.1',
          port: proxyPort,
          path: '/api/wiki-ai/chat',
          method: 'POST',
          agent: false,
          headers: {
            Origin: 'http://localhost:3000',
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
    const record = upstreamRequests[beforeCount];
    const started = Date.now();
    while (!record.closedEarly && Date.now() - started < 1500) {
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
    assert.equal(record.closedEarly, true);
  });
});

describe('mock and real adapter guards', () => {
  it('does not call fetch in mock mode and stops after abort', async () => {
    const original = globalThis.fetch;
    let called = false;
    globalThis.fetch = () => {
      called = true;
      throw new Error('fetch should not run');
    };
    try {
      const controller = new AbortController();
      const generator = streamChat({
        mode: 'mock',
        scenario: 'stream',
        messages: [{role: 'user', content: 'What is XIAO?'}],
        signal: controller.signal,
      });
      const first = await generator.next();
      assert.equal(first.value.type, 'delta');
      controller.abort();
      await assert.rejects(generator.next(), (error) => error.name === 'AbortError');
      assert.equal(called, false);
    } finally {
      globalThis.fetch = original;
    }
  });

  it('reports a missing proxy without contacting the search server', async () => {
    const original = globalThis.fetch;
    globalThis.fetch = async () => {
      throw new TypeError('connect refused');
    };
    try {
      const generator = streamChat({
        mode: 'real',
        messages: [{role: 'user', content: 'What is XIAO?'}],
      });
      await assert.rejects(generator.next(), (error) => error.code === 'proxy_unreachable');
    } finally {
      globalThis.fetch = original;
    }
  });

  it('simulates the disconnect scenario after keeping earlier text', async () => {
    const generator = streamMock({scenario: 'error-disconnect'});
    const first = await generator.next();
    assert.equal(first.value.type, 'delta');
    assert.match(first.value.text, /Mock API/);
    await assert.rejects(async () => {
      while (!(await generator.next()).done) {
        // Drain until the simulated disconnect.
      }
    }, (error) => error.code === 'mock_disconnect');
  });
});
