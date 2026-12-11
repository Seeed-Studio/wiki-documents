import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import {after, before, describe, it} from 'node:test';
import config from '../../../src/components/WikiAI/config.js';
import {isWikiAiPocEnabled} from '../../../src/components/WikiAI/api/availability.mjs';
import {
  applyFeedbackResult,
  decideFeedbackAction,
  submitFeedback,
} from '../../../src/components/WikiAI/api/feedback.mjs';
import {buildAgentChatBody, streamWikiAgent} from '../../../src/components/WikiAI/api/wikiAgent.mjs';
import {resolveOutgoingTurn} from '../../../src/components/WikiAI/api/ids.mjs';
import {dictionaryKeys, LOCALES, missingLocaleKeys, resolveLocale, translate} from '../../../src/components/WikiAI/i18n.mjs';
import {consumeMockQuota, isQuotaExhausted, limitActions, quotaFromHttpStatus} from '../../../src/components/WikiAI/api/quota.mjs';
import {
  buildSupportBody,
  canSendSupportRequest,
  chooseSupportView,
  interpretSupportHttp,
  officialSupportTarget,
  shouldContinueSupportPoll,
  showsRealTicketNumber,
  supportBannerKey,
  supportStatusKey,
  SUPPORT_POLL_INTERVAL_MS,
  SUPPORT_POLL_DEADLINE_MS,
} from '../../../src/components/WikiAI/api/supportTicket.mjs';
import {
  STORAGE_KEY,
  adoptServerConversation,
  ensureConversation,
  readConversation,
  saveSnapshot,
} from '../../../src/components/WikiAI/storage/conversation.mjs';
import {createHistoryAdapter} from '../../../src/components/WikiAI/storage/historyAdapter.mjs';
import {createAgentMock, createPublicEventStream, publicAgentEvent} from '../agentMock.cjs';
import {createNdjsonForwarder} from '../agentUpstream.cjs';
import {REAL_AGENT_UPSTREAM_ENABLED, loadConfig, startProxy} from '../proxy.cjs';

function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
  };
}

function request({port, method = 'GET', path, headers = {}, body}) {
  const payload = body == null ? null : JSON.stringify(body);
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path,
        method,
        agent: false,
        headers: {
          Origin: 'http://127.0.0.1:3000',
          ...(payload
            ? {'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload)}
            : {}),
          ...headers,
        },
      },
      (res) => {
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: Buffer.concat(chunks).toString('utf8'),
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

describe('Wiki Agent protocol', {concurrency: false}, () => {
  let proxy;
  let port;

  before(async () => {
    const configPath = new URL('../proxy.config.example.json', import.meta.url);
    const loaded = loadConfig(configPath, {});
    loaded.allowedOrigins = ['http://127.0.0.1:3000'];
    loaded.apiKey = 'poc-fake-key';
    proxy = await startProxy(loaded, {port: 0});
    port = proxy.address().port;
  });

  after(async () => {
    if (proxy) {
      await new Promise((resolve, reject) => proxy.close((error) => (error ? reject(error) : resolve())));
    }
  });

  it('lets a Wiki Agent chat preflight allow X-Wiki-AI-Features for a known origin', async () => {
    const preflight = await request({
      port,
      method: 'OPTIONS',
      path: '/api/wiki-ai/agent/chat',
      headers: {
        'Access-Control-Request-Method': 'POST',
        'Access-Control-Request-Headers': 'content-type, accept, x-wiki-ai-features',
      },
    });
    assert.equal(preflight.status, 204);
    assert.equal(preflight.headers['access-control-allow-origin'], 'http://127.0.0.1:3000');
    assert.equal(preflight.headers['access-control-allow-credentials'], 'true');
    assert.match(preflight.headers['access-control-allow-methods'], /POST/);
    assert.match(preflight.headers['access-control-allow-headers'], /X-Wiki-AI-Features/);
    assert.equal(preflight.headers['access-control-allow-origin'].includes('*'), false);

    const rejected = await request({
      port,
      method: 'OPTIONS',
      path: '/api/wiki-ai/agent/chat',
      headers: {
        Origin: 'https://evil.example',
        'Access-Control-Request-Method': 'POST',
        'Access-Control-Request-Headers': 'x-wiki-ai-features',
      },
    });
    assert.equal(rejected.status, 403);
    assert.equal(rejected.headers['access-control-allow-origin'], undefined);
    assert.equal(rejected.headers['access-control-allow-headers'], undefined);
  });

  it('keeps the conversation token on the proxy and isolates visitors', async () => {
    const created = await request({port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
    assert.equal(created.status, 201);
    const session = JSON.parse(created.body);
    const token = proxy.wikiAgentMock.dangerTokens().at(-1);
    assert.equal(created.body.includes(token), false);
    assert.equal(JSON.stringify(created.headers).includes(token), false);
    assert.match(cookieHeader(created), /^wiki_ai_visitor=vis_[0-9a-f]{32}$/);
    assert.match(String(created.headers['set-cookie']), /HttpOnly/i);
    const cookie = cookieHeader(created);

    const chat = await request({
      port,
      method: 'POST',
      path: '/api/wiki-ai/agent/chat',
      headers: {Cookie: cookie},
      body: {
        conversationId: session.conversationId,
        turnId: 'turn_example',
        message: 'How do I connect this board?',
        messages: [{role: 'user', content: 'SECRET_HISTORY'}],
        locale: 'zh-CN',
      },
    });
    assert.equal(chat.status, 200);
    assert.match(chat.headers['content-type'], /application\/x-ndjson/);
    assert.equal(chat.headers['cache-control'], 'private, no-store, no-cache, no-transform');
    assert.equal(chat.headers['x-accel-buffering'], 'no');
    assert.equal(chat.body.includes('SECRET_HISTORY'), false);
    assert.equal(chat.body.includes(token), false);
    assert.equal(chat.body.includes('trace'), false);
    assert.equal(chat.body.includes('javascript:'), false);
    assert.match(chat.body, /answer_delta/);
    const lines = chat.body.trim().split('\n').map((line) => JSON.parse(line));
    const result = lines.find((line) => line.type === 'result').result;
    assert.equal(result.reply.text, 'Use the guide.');
    assert.equal(result.turnId, 'turn_example');
    assert.match(result.attemptId, /^attempt_/);
    assert.equal(result.actions.feedbackAvailable, true);
    assert.equal(result.actions.supportAvailable, true);

    const replay = await request({
      port,
      method: 'POST',
      path: '/api/wiki-ai/agent/chat',
      headers: {Cookie: cookie},
      body: {conversationId: session.conversationId, turnId: 'turn_example', message: 'How do I connect this board?'},
    });
    const replayResult = replay.body
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line))
      .find((line) => line.type === 'result').result;
    assert.equal(replayResult.attemptId, result.attemptId);

    const other = await request({port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
    const otherCookie = cookieHeader(other);
    const denied = await request({
      port,
      method: 'POST',
      path: '/api/wiki-ai/agent/chat',
      headers: {Cookie: otherCookie},
      body: {conversationId: session.conversationId, turnId: 'turn_other', message: 'Another visitor'},
    });
    assert.equal(denied.status, 403);
    assert.equal(denied.body.includes(token), false);

    proxy.dropAgentSessions();
    const missing = await request({
      port,
      method: 'POST',
      path: '/api/wiki-ai/agent/chat',
      headers: {Cookie: cookie},
      body: {conversationId: session.conversationId, turnId: 'turn_retry', message: 'How do I connect this board?'},
    });
    assert.equal(missing.status, 403);
    assert.equal(missing.body.includes('conversationToken'), false);
    assert.notEqual(missing.status, 201);
  });

  it('switches flash and pro inside one mock conversation', async () => {
    const created = await request({port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
    const session = JSON.parse(created.body);
    const cookie = cookieHeader(created);
    const ask = (turnId, message, model) =>
      request({
        port,
        method: 'POST',
        path: '/api/wiki-ai/agent/chat',
        headers: {Cookie: cookie},
        body: {conversationId: session.conversationId, turnId, message, ...(model ? {model} : {})},
      });
    const hidden = await ask('turn_hidden', 'How do I connect this board?', 'hidden');
    assert.equal(hidden.status, 400);
    assert.equal(JSON.parse(hidden.body).error.code, 'bad_model');
    const flash = await ask('turn_flash', 'How do I connect this board?', 'flash');
    const pro = await ask('turn_pro', 'What is the pinout?', 'pro');
    const again = await ask('turn_flash_2', 'How do I connect this board?', 'flash');
    for (const [response, model] of [
      [flash, 'flash'],
      [pro, 'pro'],
      [again, 'flash'],
    ]) {
      assert.equal(response.status, 200);
      const lines = response.body.trim().split('\n').map((line) => JSON.parse(line));
      assert.deepEqual(
        lines.filter((line) => line.type === 'activity').map((line) => line.step),
        ['understand', 'docs', 'verify', 'write'],
      );
      const result = lines.find((line) => line.type === 'result').result;
      assert.equal(result.conversationId, session.conversationId);
      assert.equal(result.model, model);
      assert.equal(result.actions.feedbackAvailable, true);
      assert.equal(result.actions.supportAvailable, true);
      assert.equal(response.body.includes('gemini'), false);
    }
    assert.notEqual(
      flash.body.trim().split('\n').map((line) => JSON.parse(line)).find((line) => line.type === 'result').result.turnId,
      pro.body.trim().split('\n').map((line) => JSON.parse(line)).find((line) => line.type === 'result').result.turnId,
    );
    const replay = await ask('turn_pro', 'What is the pinout?', 'pro');
    const replayResult = replay.body.trim().split('\n').map((line) => JSON.parse(line)).find((line) => line.type === 'result').result;
    const proResult = pro.body.trim().split('\n').map((line) => JSON.parse(line)).find((line) => line.type === 'result').result;
    assert.equal(replayResult.attemptId, proResult.attemptId);
    assert.equal(replayResult.model, 'pro');
    const conflict = await ask('turn_pro', 'What is the pinout?', 'flash');
    assert.equal(conflict.status, 200);
    const conflictLine = conflict.body.trim().split('\n').map((line) => JSON.parse(line))[0];
    assert.equal(conflictLine.type, 'error');
    assert.equal(conflict.body.includes('attempt_'), false);
    const rated = await request({
      port,
      method: 'POST',
      path: '/api/wiki-ai/agent/feedback',
      headers: {Cookie: cookie},
      body: {
        conversationId: session.conversationId,
        turnId: proResult.turnId,
        attemptId: proResult.attemptId,
        rating: 'dislike',
      },
    });
    assert.equal(rated.status, 200);
    assert.equal(JSON.parse(rated.body).rating, 'dislike');
    const ticket = await request({
      port,
      method: 'POST',
      path: '/api/wiki-ai/agent/support-tickets',
      headers: {Cookie: cookie},
      body: {
        conversationId: session.conversationId,
        turnId: proResult.turnId,
        attemptId: proResult.attemptId,
        email: 'person@example.com',
        name: 'Ada',
        note: 'Need the pinout',
      },
    });
    assert.equal(ticket.status, 200);
    assert.equal(JSON.parse(ticket.body).status, 'created');
    assert.equal(ticket.body.includes('person@example.com'), false);
  });

  it('streams activity milestones and replays a saved answer as result only', async () => {
    const created = await request({port, method: 'POST', path: '/api/wiki-ai/agent/sessions', body: {}});
    const session = JSON.parse(created.body);
    const cookie = cookieHeader(created);
    const token = proxy.wikiAgentMock.dangerTokens().at(-1);
    const first = await request({
      port,
      method: 'POST',
      path: '/api/wiki-ai/agent/chat',
      headers: {Cookie: cookie},
      body: {conversationId: session.conversationId, turnId: 'turn_activity', message: 'simulate-activity-replay'},
    });
    assert.equal(first.status, 200);
    const lines = first.body.trim().split('\n').map((line) => JSON.parse(line));
    assert.deepEqual(
      lines.filter((line) => line.type === 'activity').map((line) => line.step),
      ['understand', 'docs', 'verify', 'write'],
    );
    assert.equal(lines.filter((line) => line.type === 'activity').every((line) => line.description), true);
    assert.equal(lines.some((line) => line.type === 'answer_delta'), true);
    const snapshot = lines.find((line) => line.type === 'result').result.activity;
    assert.deepEqual(
      snapshot.map((item) => item.step),
      ['understand', 'docs', 'verify', 'write'],
    );
    assert.equal(Object.hasOwn(snapshot[0], 'type'), false);
    assert.equal(first.body.includes(token), false);
    assert.equal(first.body.includes('trace'), false);
    const replay = await request({
      port,
      method: 'POST',
      path: '/api/wiki-ai/agent/chat',
      headers: {Cookie: cookie},
      body: {conversationId: session.conversationId, turnId: 'turn_activity', message: 'simulate-activity-replay'},
    });
    const replayLines = replay.body.trim().split('\n').map((line) => JSON.parse(line));
    assert.deepEqual(
      replayLines.map((line) => line.type),
      ['result'],
    );
    assert.equal(replayLines[0].result.attemptId, lines.find((line) => line.type === 'result').result.attemptId);
    assert.deepEqual(
      replayLines[0].result.activity.map((item) => item.step),
      ['understand', 'docs', 'verify', 'write'],
    );
  });

  it('does not contact a real upstream', () => {
    const source = fs.readFileSync(new URL('../proxy.cjs', import.meta.url), 'utf8');
    assert.equal(REAL_AGENT_UPSTREAM_ENABLED, false);
    assert.equal(loadConfig(new URL('../proxy.config.example.json', import.meta.url), {}).realAgentUpstreamEnabled, false);
    assert.equal(source.includes('8787'), false);
    assert.equal(proxy.wikiAgentMock.state.networkCalls, 0);
    assert.equal(config.AGENT_CHAT_URL.startsWith('http://127.0.0.1:18765/'), true);
    assert.equal(isWikiAiPocEnabled({wikiAiPocEnabled: true, nodeEnv: 'production', hostname: '127.0.0.1'}), false);
  });
});

describe('Wiki Agent client and session rules', () => {
  it('reuses a turn id only for the same unanswered question', () => {
    const first = resolveOutgoingTurn({message: 'How do I connect this board?'});
    const retry = resolveOutgoingTurn({
      pendingRetry: {turnId: first.turnId, message: 'How do I connect this board?'},
      message: 'How do I connect this board?',
    });
    const different = resolveOutgoingTurn({
      pendingRetry: {turnId: first.turnId, message: 'How do I connect this board?'},
      message: 'What is the pinout?',
    });
    assert.equal(retry.reused, true);
    assert.equal(retry.turnId, first.turnId);
    assert.equal(different.reused, false);
    assert.notEqual(different.turnId, first.turnId);
    const body = buildAgentChatBody({
      conversationId: 'conv_example',
      turnId: retry.turnId,
      message: 'How do I connect this board?',
    });
    assert.deepEqual(Object.keys(body).sort(), ['conversationId', 'message', 'turnId']);
    assert.equal(Object.hasOwn(body, 'locale'), false);
    assert.equal(Object.hasOwn(body, 'messages'), false);
  });

  it('uses the attempt id from the terminal result and does not send history', async () => {
    let captured = null;
    const fetchImpl = async (url, options) => {
      captured = {url, body: JSON.parse(options.body)};
      const payload = [
        '{"type":"answer_delta","delta":"Draft"}',
        '{"type":"answer_reset"}',
        '{"type":"answer_delta","delta":"ignored"}',
        JSON.stringify({
          type: 'result',
          result: {
            conversationId: 'conv_server',
            turnId: 'turn_server',
            attemptId: 'attempt_server',
            reply: {text: 'Use the guide.', unsupported: [], sources: [{href: 'https://wiki.seeedstudio.com/'}]},
            actions: {feedbackAvailable: true, supportAvailable: true},
          },
        }),
      ].join('\n');
      return new Response(new TextEncoder().encode(payload), {
        status: 200,
        headers: {'Content-Type': 'application/x-ndjson'},
      });
    };
    const events = [];
    for await (const event of streamWikiAgent({
      conversationId: 'conv_example',
      turnId: 'turn_example',
      message: 'How do I connect this board?',
      fetchImpl,
      url: 'http://127.0.0.1:9/agent',
    })) {
      events.push(event);
    }
    assert.deepEqual(captured.body, {
      conversationId: 'conv_example',
      turnId: 'turn_example',
      message: 'How do I connect this board?',
    });
    assert.equal(events.at(-2).text, 'Use the guide.');
    assert.equal(events.at(-2).turn.attemptId, 'attempt_server');
    assert.notEqual(events.at(-2).turn.attemptId, 'local-message-id');
    assert.equal(events.at(-2).sources[0].url, 'https://wiki.seeedstudio.com/');
  });

  it('does not treat HTTP 429 as a five-question limit', async () => {
    const fetchImpl = async () =>
      new Response(JSON.stringify({error: {message: 'capacity'}}), {
        status: 429,
        headers: {'Content-Type': 'application/json'},
      });
    await assert.rejects(
      streamWikiAgent({
        conversationId: 'conv_example',
        turnId: 'turn_example',
        message: 'Hello',
        fetchImpl,
        url: 'http://127.0.0.1:9/agent',
      }).next(),
      (error) => error.code === 'http_429' && error.message.includes('not a conversation limit'),
    );
    assert.equal(quotaFromHttpStatus(429), null);
    assert.equal(isQuotaExhausted(null), false);
    let quota = null;
    for (let count = 0; count < 5; count += 1) {
      quota = consumeMockQuota(quota);
    }
    assert.deepEqual(quota, {limit: 5, used: 5, remaining: 0, exhausted: true});
    assert.deepEqual(limitActions(true), ['new-chat', 'support']);
    assert.deepEqual(limitActions(false), ['new-chat']);
  });

  it('covers feedback changes and support receipt states without sending the chat', async () => {
    assert.equal(decideFeedbackAction({confirmed: 'like', choice: 'like'}).send, false);
    assert.equal(decideFeedbackAction({confirmed: 'like', choice: 'dislike'}).send, true);
    assert.equal(decideFeedbackAction({confirmed: 'like', pending: true, choice: 'dislike'}).send, false);
    assert.equal(applyFeedbackResult({confirmed: 'like', ok: false}).rating, 'like');
    assert.equal(applyFeedbackResult({confirmed: 'like', ok: true, rating: 'dislike'}).rating, 'dislike');

    const target = officialSupportTarget([
      {
        role: 'assistant',
        status: {type: 'complete', reason: 'stop'},
        content: [
          {
            type: 'data',
            name: 'wiki-agent-turn',
            data: {
              conversationId: 'conv_old',
              turnId: 'turn_old',
              attemptId: 'attempt_old',
              supportAvailable: true,
              feedbackAvailable: true,
            },
          },
        ],
      },
      {
        role: 'assistant',
        status: {type: 'complete', reason: 'stop'},
        content: [
          {
            type: 'data',
            name: 'wiki-agent-turn',
            data: {
              conversationId: 'conv_new',
              turnId: 'turn_new',
              attemptId: 'attempt_new',
              supportAvailable: false,
              feedbackAvailable: true,
            },
          },
        ],
      },
    ]);
    assert.equal(target.available, false);
    assert.notEqual(target.turn && target.turn.attemptId, 'attempt_old');
    const afterFailure = officialSupportTarget([
      target.turn
        ? {
            role: 'assistant',
            status: {type: 'complete', reason: 'stop'},
            content: [
              {
                type: 'data',
                name: 'wiki-agent-turn',
                data: {
                  conversationId: 'conv_new',
                  turnId: 'turn_new',
                  attemptId: 'attempt_new',
                  supportAvailable: true,
                  feedbackAvailable: true,
                },
              },
            ],
          }
        : null,
      {role: 'assistant', status: {type: 'incomplete', reason: 'error'}, content: [{type: 'text', text: 'stopped'}]},
    ]);
    assert.equal(afterFailure.available, true);
    assert.equal(afterFailure.turn.attemptId, 'attempt_new');

    const built = buildSupportBody({
      conversationId: 'conv_example',
      turnId: 'turn_example',
      attemptId: 'attempt_example',
      email: 'customer@example.invalid',
      name: 'Customer Name',
      note: 'Additional information',
      messages: [{role: 'user', content: 'SECRET_HISTORY'}],
      description: 'SECRET_HISTORY',
    });
    assert.deepEqual(Object.keys(built.body).sort(), ['attemptId', 'conversationId', 'email', 'name', 'note', 'turnId']);
    assert.equal(JSON.stringify(built.body).includes('SECRET_HISTORY'), false);

    assert.equal(interpretSupportHttp(200, {reference: 'ref', status: 'created', ticketNumber: '102486'}).kind, 'created');
    assert.equal(interpretSupportHttp(202, {reference: 'ref', status: 'submitting', ticketNumber: null}).kind, 'submitting');
    assert.equal(interpretSupportHttp(503, {reference: 'ref', status: 'retryable', ticketNumber: null}).kind, 'retryable');
    assert.equal(interpretSupportHttp(200, {reference: 'ref_review', status: 'needs_review'}).kind, 'needs_review');
    assert.equal(interpretSupportHttp(503, {reason: 'summary_unavailable', status: 'retryable'}).kind, 'summary_unavailable');
    assert.equal(
      interpretSupportHttp(503, {reference: 'ref', status: 'created', ticketNumber: '999'}).kind === 'created',
      false,
    );
    assert.equal(interpretSupportHttp(409, {error: {message: 'conflict'}}).kind, 'conflict');
    const liveCreated = interpretSupportHttp(200, {
      reference: 'ref_live',
      status: 'created',
      mode: 'live',
      ticketNumber: '88421',
      email: 'customer@example.invalid',
    });
    assert.equal(liveCreated.kind, 'created');
    assert.equal(liveCreated.simulated, false);
    assert.equal(liveCreated.receipt.email, undefined);
    assert.equal(showsRealTicketNumber(liveCreated.receipt, true), true);
    assert.equal(supportStatusKey('created', liveCreated.receipt, true), 'support.realCreated');
    const liveReview = interpretSupportHttp(200, {
      reference: 'ref_review',
      status: 'needs_review',
      mode: 'live',
      ticketNumber: '88421',
    });
    assert.equal(liveReview.kind, 'needs_review');
    assert.equal(showsRealTicketNumber(liveReview.receipt, true), false);
    assert.equal(supportStatusKey('needs_review', liveReview.receipt, true), 'support.realNeedsReview');
    const liveRetry = interpretSupportHttp(503, {
      reference: 'ref_retry',
      status: 'retryable',
      mode: 'live',
      ticketNumber: '88421',
    });
    assert.equal(liveRetry.kind, 'retryable');
    assert.equal(showsRealTicketNumber(liveRetry.receipt, true), false);
    assert.equal(
      interpretSupportHttp(503, {reason: 'summary_unavailable', status: 'retryable', mode: 'live'}).kind,
      'summary_unavailable',
    );
    assert.equal(canSendSupportRequest({mode: 'agent', available: true, supportWrite: false}), false);
    assert.equal(canSendSupportRequest({mode: 'agent', available: false, supportWrite: true}), false);
    assert.equal(canSendSupportRequest({mode: 'agent', available: true, supportWrite: true}), true);
    assert.equal(canSendSupportRequest({mode: 'mock', available: false, supportWrite: false}), true);
    assert.equal(supportBannerKey({disabled: true, upstream: 'real', supportWrite: true}), 'support.writeDisabled');
    assert.equal(supportBannerKey({disabled: false, upstream: 'real', supportWrite: true}), 'support.realBanner');
    assert.equal(supportBannerKey({disabled: false, upstream: 'mock', supportWrite: true}), 'support.simulated');
    assert.equal(
      supportStatusKey('created', {status: 'created', mode: 'simulated', ticketNumber: '102486'}, false),
      'support.created',
    );
    assert.equal(interpretSupportHttp(429, {}).quotaExhausted, false);
    assert.equal(interpretSupportHttp(403, {error: {code: 'session_unavailable'}}).kind, 'session_unavailable');
    const serverError = interpretSupportHttp(500, {
      reference: 'ref_server',
      status: 'created',
      mode: 'live',
      ticketNumber: '88421',
    });
    assert.equal(serverError.kind, 'needs_review');
    assert.equal(serverError.receipt.reference, 'ref_server');
    assert.equal(supportStatusKey('needs_review', serverError.receipt, true), 'support.realNeedsReview');
    assert.equal(
      interpretSupportHttp(500, {reference: 'ref_server', status: 'submitting', mode: 'live'}).kind,
      'submitting',
    );
    assert.equal(
      interpretSupportHttp(500, {reference: 'ref_server', status: 'needs_review', mode: 'live'}).kind,
      'needs_review',
    );
    assert.equal(
      interpretSupportHttp(500, {reference: 'ref_server', status: 'retryable', mode: 'live'}).kind,
      'retryable',
    );
    const timedOut = interpretSupportHttp(504, {error: {code: 'agent_upstream_timeout'}});
    assert.equal(timedOut.kind, 'failed');
    assert.equal(timedOut.uncertain, true);
    const unreachable = interpretSupportHttp(502, {error: {code: 'agent_upstream_unreachable'}});
    assert.equal(unreachable.uncertain, true);
    const definite = interpretSupportHttp(502, {error: {code: 'agent_upstream_error'}});
    assert.equal(definite.kind, 'failed');
    assert.equal(definite.uncertain, false);
    assert.equal(
      chooseSupportView(timedOut, {support: {reference: 'ref_live', status: 'created', mode: 'live', ticketNumber: '88421'}}).kind,
      'created',
    );
    assert.equal(chooseSupportView(timedOut, {support: null}).kind, 'submitting');
    assert.equal(chooseSupportView(definite, {support: null}).kind, 'failed');
    assert.equal(chooseSupportView(definite, null).kind, 'failed');
    for (const locale of LOCALES) {
      assert.equal(missingLocaleKeys(locale).length, 0);
      assert.equal(translate(locale, 'support.failed').includes('support.failed'), false);
      assert.equal(translate(locale, 'support.unconfirmed').length > 0, true);
      assert.equal(translate(locale, 'session.missing').length > 0, true);
      assert.equal(translate(locale, 'support.emailInvalid').length > 0, true);
    }
    assert.equal(translate('en', 'support.failed'), 'The support request could not be completed.');
    assert.equal(SUPPORT_POLL_INTERVAL_MS >= 1000, true);
    assert.equal(shouldContinueSupportPoll({startedAt: 0, now: SUPPORT_POLL_INTERVAL_MS, status: 'submitting', closed: false}), true);
    assert.equal(shouldContinueSupportPoll({startedAt: 0, now: SUPPORT_POLL_DEADLINE_MS, status: 'submitting', closed: false}), false);
    assert.equal(shouldContinueSupportPoll({startedAt: 0, now: 1000, status: 'submitting', closed: true}), false);

    let feedbackBody = null;
    await submitFeedback(
      {conversationId: 'conv_example', turnId: 'turn_example', attemptId: 'attempt_example', rating: 'like'},
      {
        url: 'http://127.0.0.1:9/feedback',
        fetchImpl: async (_url, options) => {
          feedbackBody = JSON.parse(options.body);
          return new Response(JSON.stringify({rating: 'like'}), {status: 200, headers: {'Content-Type': 'application/json'}});
        },
      },
    );
    assert.deepEqual(Object.keys(feedbackBody).sort(), ['attemptId', 'conversationId', 'rating', 'turnId']);
    assert.equal(feedbackBody.attemptId, 'attempt_example');
  });

  it('simulates support receipts and keeps the first note', () => {
    const mock = createAgentMock();
    const visitor = 'vis_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';
    const session = mock.createSession(visitor);
    const opened = mock.openChat({
      visitorId: visitor,
      token: session.token,
      conversationId: session.conversationId,
      turnId: 'turn_example',
      message: 'How do I connect this board?',
    });
    opened.finish();
    const answer = opened.events.find((event) => event.type === 'result').result;
    assert.equal(publicAgentEvent({type: 'trace', secret: session.token}), null);
    const input = {
      visitorId: visitor,
      token: session.token,
      conversationId: session.conversationId,
      turnId: answer.turnId,
      attemptId: answer.attemptId,
      email: 'customer@example.invalid',
      name: 'Customer Name',
      note: 'First note',
    };
    mock.setSupportScenario('created');
    const created = mock.supportTicket(input);
    assert.equal(created.status, 200);
    assert.equal(created.body.status, 'created');
    assert.equal(created.body.ticketNumber, '102486');
    const again = mock.supportTicket({...input, note: 'Changed note'});
    assert.equal(again.body.reference, created.body.reference);
    assert.equal(mock.storedNote(visitor, session.conversationId, answer.attemptId), 'First note');
    const conflict = mock.supportTicket({...input, email: 'other@example.invalid'});
    assert.equal(conflict.status, 409);

    mock.setSupportScenario('submitting');
    const second = mock.createSession(visitor);
    const secondChat = mock.openChat({
      visitorId: visitor,
      token: second.token,
      conversationId: second.conversationId,
      turnId: 'turn_submit',
      message: 'Need help',
    });
    secondChat.finish();
    const secondAnswer = secondChat.events.find((event) => event.type === 'result').result;
    const submitting = mock.supportTicket({
      visitorId: visitor,
      token: second.token,
      conversationId: second.conversationId,
      turnId: secondAnswer.turnId,
      attemptId: secondAnswer.attemptId,
      email: 'customer@example.invalid',
    });
    assert.equal(submitting.status, 202);
    const firstPoll = mock.answerActions({
      visitorId: visitor,
      token: second.token,
      conversationId: second.conversationId,
      turnId: secondAnswer.turnId,
      attemptId: secondAnswer.attemptId,
    });
    assert.equal(firstPoll.body.support.status, 'submitting');
    const secondPoll = mock.answerActions({
      visitorId: visitor,
      token: second.token,
      conversationId: second.conversationId,
      turnId: secondAnswer.turnId,
      attemptId: secondAnswer.attemptId,
    });
    assert.equal(secondPoll.body.support.status, 'created');
    assert.equal(secondPoll.body.support.ticketNumber, '102486');

    for (const [scenario, status, kind] of [
      ['retryable', 503, 'retryable'],
      ['needs_review', 200, 'needs_review'],
      ['summary_unavailable', 503, 'summary_unavailable'],
      ['receipt_on_503', 503, 'retryable'],
    ]) {
      const fresh = mock.createSession(visitor);
      const chat = mock.openChat({
        visitorId: visitor,
        token: fresh.token,
        conversationId: fresh.conversationId,
        turnId: `turn_${scenario}`,
        message: 'Question',
      });
      chat.finish();
      const ids = chat.events.find((event) => event.type === 'result').result;
      mock.setSupportScenario(scenario);
      const response = mock.supportTicket({
        visitorId: visitor,
        token: fresh.token,
        conversationId: fresh.conversationId,
        turnId: ids.turnId,
        attemptId: ids.attemptId,
        email: 'customer@example.invalid',
      });
      assert.equal(response.status, status);
      assert.equal(interpretSupportHttp(response.status, response.body).kind, kind);
      assert.equal(JSON.stringify(response.body).includes('customer@example.invalid'), false);
    }
  });

  it('restores an agent conversation without a token and does not migrate Mock history', async () => {
    const storage = memoryStorage();
    const mock = ensureConversation('mock', storage);
    assert.equal(ensureConversation('agent', storage).record.mode, 'mock');
    const adopted = adoptServerConversation(
      {conversationId: 'conv_server_1', expiresAt: '2099-01-01T00:00:00.000Z'},
      storage,
    );
    assert.equal(adopted.ok, true);
    assert.notEqual(adopted.record.conversationId, mock.record.conversationId);
    const stale = saveSnapshot({
      conversationId: mock.record.conversationId,
      mode: 'mock',
      storage,
      repository: {messages: []},
    });
    assert.equal(stale.status, 'stale');
    saveSnapshot({
      conversationId: adopted.record.conversationId,
      mode: 'agent',
      storage,
      agentSession: {
        status: 'active',
        server: true,
        conversationToken: 'private_token',
        apiKey: 'super-secret-key',
        pendingRetry: {turnId: 'turn_saved', message: 'How do I connect this board?'},
      },
      repository: {
        headId: 'a1',
        messages: [
          {
            parentId: null,
            message: {
              id: 'a1',
              role: 'assistant',
              createdAt: 10,
              status: {type: 'complete', reason: 'stop'},
              content: [
                {type: 'text', text: 'Use the guide.'},
                {
                  type: 'data',
                  name: 'wiki-agent-turn',
                  data: {
                    conversationId: 'conv_server_1',
                    turnId: 'turn_saved',
                    attemptId: 'attempt_saved',
                    feedbackAvailable: true,
                    supportAvailable: true,
                    conversationToken: 'private_token',
                  },
                },
              ],
            },
          },
        ],
      },
    });
    const raw = storage.getItem(STORAGE_KEY);
    assert.equal(raw.includes('private_token'), false);
    assert.equal(raw.includes('super-secret-key'), false);
    assert.equal(raw.includes('turn_saved'), true);
    const originalFetch = globalThis.fetch;
    let called = false;
    globalThis.fetch = () => {
      called = true;
      throw new Error('fetch should not run');
    };
    try {
      const loaded = await createHistoryAdapter({
        conversationId: 'conv_server_1',
        getMode: () => 'agent',
        storage,
      }).load();
      assert.equal(called, false);
      assert.equal(loaded.messages[0].message.content.find((part) => part.type === 'text').text, 'Use the guide.');
      const turn = loaded.messages[0].message.content.find((part) => part.name === 'wiki-agent-turn').data;
      assert.equal(turn.attemptId, 'attempt_saved');
      assert.equal(Object.hasOwn(turn, 'conversationToken'), false);
    } finally {
      globalThis.fetch = originalFetch;
    }
    assert.equal(readConversation(storage).record.mode, 'agent');
  });

  it('uses the Docusaurus locale and the same copy keys in five languages', () => {
    assert.equal(resolveLocale('en'), 'en');
    assert.equal(resolveLocale('cn'), 'zh-CN');
    assert.equal(resolveLocale('zh-CN'), 'zh-CN');
    assert.equal(resolveLocale('ja'), 'ja');
    assert.equal(resolveLocale('es'), 'es');
    assert.equal(resolveLocale('pt-br'), 'pt-BR');
    assert.equal(resolveLocale('pt-BR'), 'pt-BR');
    assert.equal(resolveLocale('fr'), 'en');
    assert.equal(resolveLocale(undefined), 'en');
    const source = fs.readFileSync(new URL('../../../src/components/WikiAI/i18n.mjs', import.meta.url), 'utf8');
    const resolver = source.slice(source.indexOf('export function resolveLocale'), source.indexOf('export function dictionaryKeys'));
    assert.equal(resolver.includes('navigator'), false);
    assert.equal(resolver.includes('location'), false);
    const keys = dictionaryKeys();
    assert.ok(keys.length > 40);
    for (const locale of LOCALES) {
      assert.deepEqual(missingLocaleKeys(locale), []);
    }
    assert.equal(keys.includes('Seeed Wiki AI') , false);
  });
});

describe('activity field checks', () => {
  it('drops unknown, duplicate, and illegal activity data without failing the answer', () => {
    const mock = createAgentMock();
    const session = mock.createSession('vis_bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb');
    const opened = mock.openChat({
      visitorId: 'vis_bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
      token: session.token,
      conversationId: session.conversationId,
      turnId: 'turn_invalid',
      message: 'simulate-activity-invalid',
    });
    const publish = (events) => {
      const stream = createPublicEventStream();
      return events.map((event) => stream(event)).filter(Boolean);
    };
    const events = publish(opened.events);
    assert.deepEqual(
      events.filter((event) => event.type === 'activity').map((event) => event.step),
      ['understand', 'docs'],
    );
    assert.equal(JSON.stringify(events).includes(session.token), false);
    assert.equal(JSON.stringify(events).includes('plan'), false);
    assert.equal(JSON.stringify(events).includes('trace'), false);
    assert.equal(JSON.stringify(events).includes('not-real'), false);
    const result = events.find((event) => event.type === 'result').result;
    assert.equal(result.reply.text, 'Use the guide.');
    assert.deepEqual(
      result.activity.map((item) => item.step),
      ['understand', 'docs', 'verify'],
    );
    assert.equal(result.activity[2].description, 'Optional detail');
    assert.equal(Object.hasOwn(result.activity[0], 'plan'), false);
    opened.finish();

    const partial = mock.openChat({
      visitorId: 'vis_bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
      token: session.token,
      conversationId: session.conversationId,
      turnId: 'turn_partial',
      message: 'simulate-activity-partial',
    });
    const partialEvents = publish(partial.events);
    const partialActivity = partialEvents.filter((event) => event.type === 'activity');
    assert.deepEqual(
      partialActivity.map((event) => event.step),
      ['understand', 'verify'],
    );
    assert.equal(Object.hasOwn(partialActivity[1], 'description'), false);
    assert.equal(partialEvents.some((event) => event.type === 'result'), true);
    partial.finish();

    const reset = mock.openChat({
      visitorId: 'vis_bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
      token: session.token,
      conversationId: session.conversationId,
      turnId: 'turn_reset',
      message: 'simulate-activity-reset',
    });
    const resetTypes = publish(reset.events).map((event) => event.type);
    assert.equal(resetTypes.indexOf('activity') < resetTypes.indexOf('answer_reset'), true);
    assert.equal(resetTypes.includes('answer_delta'), true);
    assert.equal(resetTypes.includes('result'), true);
    assert.equal(Object.hasOwn(reset.events.find((event) => event.type === 'result').result, 'activity'), false);
  });

  it('reads the upstream error field and keeps internal details out of the public event', () => {
    const safe = publicAgentEvent({
      type: 'error',
      message: 'The assistant could not finish.',
      token: 'secret-token',
      trace: 'hidden',
    });
    assert.deepEqual(safe, {type: 'error', message: 'The assistant could not finish.'});
    const internal = publicAgentEvent({
      type: 'error',
      error: 'Error: fail\n    at run (/home/app/agent.js:10:5)',
      token: 'secret-token',
    });
    assert.deepEqual(internal, {type: 'error', message: 'The response did not finish.'});
    assert.equal(JSON.stringify(internal).includes('secret-token'), false);
    assert.equal(JSON.stringify(internal).includes('/home/app'), false);
    const nested = publicAgentEvent({type: 'error', error: {message: 'Authorization: Bearer secret-token', stack: 'hidden'}});
    assert.equal(nested.message, 'The response did not finish.');
    assert.equal(JSON.stringify(nested).includes('Bearer'), false);

    const lines = [];
    const forwarder = createNdjsonForwarder({
      secrets: ['secret-token'],
      onLine(line) {
        lines.push(line);
      },
    });
    forwarder.push(
      Buffer.from(
        `${JSON.stringify({type: 'activity', step: 'understand', label: 'Understanding your question', elapsedMs: 29, plan: 'hidden'})}\n`,
      ),
    );
    forwarder.push(
      Buffer.from(
        `${JSON.stringify({type: 'activity', step: 'understand', label: 'Understanding your question', elapsedMs: 30})}\n`,
      ),
    );
    forwarder.push(Buffer.from(`${JSON.stringify({type: 'activity', step: 'docs', label: 'secret-token', elapsedMs: 10})}\n`));
    forwarder.push(Buffer.from(`${JSON.stringify({type: 'answer_delta', delta: 'Use the guide.'})}\n`));
    forwarder.end();
    assert.equal(JSON.parse(lines[0]).type, 'activity');
    assert.equal(JSON.parse(lines[0]).step, 'understand');
    assert.equal(Object.hasOwn(JSON.parse(lines[0]), 'plan'), false);
    assert.equal(lines.filter((line) => JSON.parse(line).type === 'activity').length, 1);
    assert.equal(JSON.parse(lines.at(-1)).type, 'error');
    assert.equal(lines.some((line) => line.includes('secret-token')), false);
    assert.equal(lines.some((line) => line.includes('Use the guide')), false);
  });

  it('rejects activity values outside the allowed elapsed range', () => {
    assert.equal(publicAgentEvent({type: 'activity', step: 'understand', label: 'Understanding your question', elapsedMs: 0}).elapsedMs, 0);
    assert.equal(
      publicAgentEvent({type: 'activity', step: 'write', label: 'Writing your answer', elapsedMs: 30 * 60 * 1000}).elapsedMs,
      30 * 60 * 1000,
    );
    assert.equal(publicAgentEvent({type: 'activity', step: 'write', label: 'Writing your answer', elapsedMs: 30 * 60 * 1000 + 1}), null);
    assert.equal(publicAgentEvent({type: 'activity', step: 'write', label: 'Writing your answer', elapsedMs: 1.5}), null);
    assert.equal(publicAgentEvent({type: 'activity', step: 'write', label: 'Writing your answer', elapsedMs: '29'}), null);
    assert.equal(publicAgentEvent({type: 'activity', step: 'write', label: '', elapsedMs: 29}), null);
    assert.equal(publicAgentEvent({type: 'plan', step: 'understand', label: 'Understanding your question', elapsedMs: 29}), null);
  });
});
