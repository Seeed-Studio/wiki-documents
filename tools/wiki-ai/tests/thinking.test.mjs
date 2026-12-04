import assert from 'node:assert/strict';
import {register} from 'node:module';
import {describe, it} from 'node:test';

await register(new URL('./jsx-loader.mjs', import.meta.url), import.meta.url);

const React = (await import('react')).default;
const {renderToStaticMarkup} = await import('react-dom/server');
const {NdjsonStreamParser} = await import('../../../src/components/WikiAI/api/ndjson.mjs');
const {buildDebugExport, WIKI_AI_VERSION} = await import('../../../src/components/WikiAI/api/debugExport.mjs');
const {
  canChangeThinking,
  pendingRetryForOutcome,
  planAgentRequest,
  resolveOutgoingTurn,
} = await import('../../../src/components/WikiAI/api/ids.mjs');
const {consumeMockQuota, initialMockQuota} = await import('../../../src/components/WikiAI/api/quota.mjs');
const {sanitizeAgentSession} = await import('../../../src/components/WikiAI/api/sessionState.mjs');
const {buildAgentChatBody, streamWikiAgent} = await import('../../../src/components/WikiAI/api/wikiAgent.mjs');
const {LOCALES, missingLocaleKeys, translate} = await import('../../../src/components/WikiAI/i18n.mjs');
const ThinkingButton = (await import('../../../src/components/WikiAI/components/ThinkingButton.jsx')).default;
const {publicAgentEvent} = await import('../agentMock.cjs');
const {
  STORAGE_KEY,
  adoptServerConversation,
  ensureConversation,
  readConversation,
  readThinkingEnabled,
  replaceConversation,
  saveSnapshot,
  setThinkingEnabled,
  updateConversationMode,
} = await import('../../../src/components/WikiAI/storage/conversation.mjs');

function memoryStorage(initial) {
  const data = new Map(initial ? Object.entries(initial) : []);
  return {
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
    removeItem(key) {
      data.delete(key);
    },
  };
}

function ndjsonResponse(lines) {
  return new Response(new TextEncoder().encode(lines.join('\n')), {
    status: 200,
    headers: {'Content-Type': 'application/x-ndjson'},
  });
}

function resultLine(extra = {}) {
  return JSON.stringify({
    type: 'result',
    result: {
      conversationId: 'conv_example',
      turnId: 'turn_example',
      attemptId: 'attempt_example',
      reply: {text: 'Use the guide.', unsupported: [], sources: []},
      actions: {feedbackAvailable: true, supportAvailable: true},
      ...extra,
    },
  });
}

describe('Thinking model selection', () => {
  it('sends flash by default and pro when Thinking is on', async () => {
    const bodies = [];
    const fetchImpl = async (_url, options) => {
      bodies.push(JSON.parse(options.body));
      const model = JSON.parse(options.body).model;
      return ndjsonResponse([
        JSON.stringify({type: 'activity', step: 'understand', label: 'Understanding your question', elapsedMs: 29}),
        JSON.stringify({type: 'answer_delta', delta: 'Use the guide.'}),
        resultLine(model === 'pro' ? {model: 'pro'} : {}),
      ]);
    };
    const flashEvents = [];
    for await (const event of streamWikiAgent({
      conversationId: 'conv_example',
      turnId: 'turn_flash',
      message: 'How do I connect this board?',
      model: 'flash',
      fetchImpl,
      url: 'http://127.0.0.1:9/agent',
    })) {
      flashEvents.push(event);
    }
    assert.equal(bodies[0].model, 'flash');
    assert.equal(flashEvents.some((event) => event.type === 'activity'), true);
    assert.equal(flashEvents.some((event) => event.type === 'result' && Object.hasOwn(event, 'model')), false);
    const proEvents = [];
    for await (const event of streamWikiAgent({
      conversationId: 'conv_example',
      turnId: 'turn_pro',
      message: 'How do I connect this board?',
      model: 'pro',
      fetchImpl,
      url: 'http://127.0.0.1:9/agent',
    })) {
      proEvents.push(event);
    }
    assert.equal(bodies[1].model, 'pro');
    assert.equal(proEvents.find((event) => event.type === 'result').model, 'pro');
    assert.equal(proEvents.find((event) => event.type === 'result').turn.model, 'pro');
    assert.throws(() => buildAgentChatBody({conversationId: 'conv_example', turnId: 'turn_bad', message: 'Hello', model: 'gemini-2.5-pro'}), /invalid/);
    const omitted = buildAgentChatBody({conversationId: 'conv_example', turnId: 'turn_old', message: 'Hello'});
    assert.equal(Object.hasOwn(omitted, 'model'), false);
  });

  it('keeps one conversation across flash, pro, and flash, and does not reuse a finished turn', () => {
    const conversationId = 'conv_same';
    let pending = null;
    const sent = [];
    const ask = (message, thinkingEnabled, outcome = 'done') => {
      const planned = planAgentRequest({pendingRetry: pending, message, thinkingEnabled});
      sent.push({conversationId, ...planned, message});
      pending = pendingRetryForOutcome(outcome, {turnId: planned.turnId, message, model: planned.model});
      return planned;
    };
    const first = ask('How do I connect this board?', false);
    const second = ask('How do I connect this board?', true);
    const third = ask('What is the pinout?', false);
    assert.deepEqual(sent.map((item) => item.conversationId), [conversationId, conversationId, conversationId]);
    assert.deepEqual(sent.map((item) => item.model), ['flash', 'pro', 'flash']);
    assert.equal(new Set(sent.map((item) => item.turnId)).size, 3);
    assert.equal(first.reused, false);
    assert.equal(second.reused, false);
    assert.equal(third.reused, false);
    const repeated = ask('What is the pinout?', false);
    assert.equal(repeated.reused, false);
    assert.notEqual(repeated.turnId, third.turnId);
    assert.equal(pending, null);
  });

  it('retries a failed request with the original model and turn, unless Thinking changes', () => {
    const failed = planAgentRequest({message: 'How do I connect this board?', thinkingEnabled: false});
    const pending = pendingRetryForOutcome('failed', {
      turnId: failed.turnId,
      message: 'How do I connect this board?',
      model: failed.model,
    });
    const retry = planAgentRequest({
      pendingRetry: pending,
      message: 'How do I connect this board?',
      thinkingEnabled: false,
    });
    assert.equal(retry.reused, true);
    assert.equal(retry.turnId, failed.turnId);
    assert.equal(retry.model, 'flash');
    const disconnected = pendingRetryForOutcome('aborted', {
      turnId: failed.turnId,
      message: 'How do I connect this board?',
      model: 'pro',
    });
    const same = planAgentRequest({
      pendingRetry: disconnected,
      message: 'How do I connect this board?',
      thinkingEnabled: true,
    });
    assert.equal(same.reused, true);
    assert.equal(same.model, 'pro');
    const switched = planAgentRequest({
      pendingRetry: disconnected,
      message: 'How do I connect this board?',
      thinkingEnabled: false,
    });
    assert.equal(switched.reused, false);
    assert.equal(switched.model, 'flash');
    assert.notEqual(switched.turnId, failed.turnId);
    assert.equal(pendingRetryForOutcome('done', {turnId: failed.turnId, message: 'How do I connect this board?', model: 'flash'}), null);
  });

  it('does not treat an old pending record without a model as flash', () => {
    const legacy = sanitizeAgentSession({
      status: 'active',
      server: true,
      pendingRetry: {turnId: 'turn_legacy_saved', message: 'How do I connect this board?'},
    });
    assert.deepEqual(legacy.pendingRetry, {turnId: 'turn_legacy_saved', message: 'How do I connect this board?'});
    const flash = planAgentRequest({
      pendingRetry: legacy.pendingRetry,
      message: 'How do I connect this board?',
      thinkingEnabled: false,
    });
    assert.equal(flash.reused, false);
    assert.equal(flash.model, 'flash');
    assert.notEqual(flash.turnId, 'turn_legacy_saved');
    const oldCaller = resolveOutgoingTurn({
      pendingRetry: legacy.pendingRetry,
      message: 'How do I connect this board?',
    });
    assert.equal(oldCaller.reused, true);
    assert.equal(oldCaller.model, 'default');
    const illegal = sanitizeAgentSession({
      status: 'active',
      server: true,
      pendingRetry: {turnId: 'turn_bad', message: 'Hello', model: 'gemini-2.5-pro'},
    });
    assert.equal(illegal.pendingRetry, null);
    const saved = sanitizeAgentSession({
      status: 'active',
      server: true,
      pendingRetry: {turnId: 'turn_saved', message: 'Hello', model: 'pro'},
    });
    assert.equal(saved.pendingRetry.model, 'pro');
  });

  it('restores Thinking inside the saved conversation and resets it for a new one', () => {
    const storage = memoryStorage();
    const legacy = {
      schemaVersion: 1,
      conversationId: 'conv_legacy_record',
      createdAt: 1,
      updatedAt: 2,
      mode: 'agent',
      headId: 'user-1',
      messages: [
        {
          parentId: null,
          message: {
            id: 'user-1',
            role: 'user',
            createdAt: 1,
            content: [{type: 'text', id: 'text', text: 'Keep this history'}],
          },
        },
      ],
      quota: {limit: 5, used: 2, remaining: 3, exhausted: false},
      agentSession: {
        status: 'active',
        server: true,
        pendingRetry: {turnId: 'turn_legacy_saved', message: 'Keep this history'},
        integration: {upstream: 'mock'},
      },
    };
    storage.setItem(STORAGE_KEY, JSON.stringify(legacy));
    const restored = ensureConversation('mock', storage);
    assert.equal(restored.record.conversationId, 'conv_legacy_record');
    assert.equal(readThinkingEnabled(restored.record), false);
    assert.equal(restored.record.messages[0].message.content[0].text, 'Keep this history');
    assert.deepEqual(restored.record.quota, legacy.quota);
    const draft = 'Do not clear this draft';
    const enabled = setThinkingEnabled(true, storage);
    assert.equal(enabled.ok, true);
    const refreshed = readConversation(storage);
    assert.equal(readThinkingEnabled(refreshed.record), true);
    assert.equal(refreshed.record.conversationId, 'conv_legacy_record');
    assert.equal(refreshed.record.messages[0].message.content[0].text, 'Keep this history');
    assert.deepEqual(refreshed.record.quota, legacy.quota);
    assert.equal(draft, 'Do not clear this draft');
    const quota = consumeMockQuota(consumeMockQuota(initialMockQuota()));
    saveSnapshot({
      conversationId: 'conv_legacy_record',
      mode: 'agent',
      storage,
      repository: {headId: 'user-1', messages: refreshed.record.messages},
      quota,
      agentSession: refreshed.record.agentSession,
    });
    assert.equal(readThinkingEnabled(readConversation(storage).record), true);
    assert.deepEqual(readConversation(storage).record.quota, quota);
    setThinkingEnabled(false, storage);
    assert.equal(readThinkingEnabled(readConversation(storage).record), false);
    assert.equal(readConversation(storage).record.messages.length, 1);
    const kept = saveSnapshot({
      conversationId: 'conv_legacy_record',
      mode: 'agent',
      storage,
      repository: {messages: []},
      thinkingEnabled: true,
    });
    assert.equal(kept.ok, true);
    assert.equal(readConversation(storage).record.messages[0].message.content[0].text, 'Keep this history');
    assert.equal(readThinkingEnabled(readConversation(storage).record), true);
    assert.deepEqual(readConversation(storage).record.quota, quota);
    const switched = updateConversationMode('mock', storage);
    assert.equal(switched.ok, false);
    const created = replaceConversation('mock', storage);
    assert.notEqual(created.record.conversationId, 'conv_legacy_record');
    assert.equal(readThinkingEnabled(created.record), false);
    const adopted = adoptServerConversation({conversationId: 'conv_server_new', expiresAt: '2099-01-01T00:00:00.000Z'}, storage);
    assert.equal(readThinkingEnabled(adopted.record), false);
    assert.equal(adopted.record.conversationId, 'conv_server_new');
  });

  it('locks the Thinking control while an answer is running and keeps it a button', () => {
    assert.equal(canChangeThinking(true), false);
    assert.equal(canChangeThinking(false), true);
    const off = renderToStaticMarkup(
      React.createElement(ThinkingButton, {pressed: false, disabled: false, label: 'Thinking', title: 'Thinking is off'}),
    );
    const on = renderToStaticMarkup(
      React.createElement(ThinkingButton, {pressed: true, disabled: true, label: 'Thinking', title: 'Thinking is on'}),
    );
    assert.equal(off.includes('type="button"'), true);
    assert.equal(off.includes('aria-pressed="false"'), true);
    assert.equal(off.includes('disabled'), false);
    assert.equal(off.includes('thinkingOn'), false);
    assert.equal(on.includes('type="button"'), true);
    assert.equal(on.includes('aria-pressed="true"'), true);
    assert.equal(on.includes('disabled'), true);
    assert.equal(on.includes('thinkingOn'), true);
    assert.equal(on.includes('gemini'), false);
    assert.equal(on.includes('flash'), false);
    for (const locale of LOCALES) {
      assert.equal(missingLocaleKeys(locale).length, 0);
      const label = translate(locale, 'composer.thinking');
      assert.equal(label.length > 0, true);
      assert.equal(label.toLowerCase().includes('flash'), false);
      assert.equal(label.toLowerCase().includes('gemini'), false);
      assert.equal(translate(locale, 'composer.thinkingOn').length > 0, true);
      assert.equal(translate(locale, 'composer.thinkingOff').length > 0, true);
    }
  });

  it('keeps a legal result model and drops internal model identifiers', () => {
    const parser = new NdjsonStreamParser();
    const kept = parser.push(`${resultLine({model: 'pro', modelId: 'gemini-secret', provider: 'google'})}\n`);
    assert.equal(kept.events[0].result.model, 'pro');
    assert.equal(JSON.stringify(kept.events[0]).includes('gemini-secret'), false);
    assert.equal(JSON.stringify(kept.events[0]).includes('provider'), false);
    const missing = new NdjsonStreamParser().push(`${resultLine()}\n`);
    assert.equal(missing.failure, null);
    assert.equal(Object.hasOwn(missing.events[0].result, 'model'), false);
    assert.equal(missing.events[0].result.reply.text, 'Use the guide.');
    const illegal = new NdjsonStreamParser().push(`${resultLine({model: 'gemini-2.5-pro', modelId: 'gemini-secret'})}\n`);
    assert.equal(Object.hasOwn(illegal.events[0].result, 'model'), false);
    assert.equal(illegal.events[0].result.actions.feedbackAvailable, true);
    const published = publicAgentEvent({
      type: 'result',
      result: {
        conversationId: 'conv_example',
        turnId: 'turn_example',
        attemptId: 'attempt_example',
        model: 'flash',
        modelId: 'gemini-secret',
        provider: 'google',
        reply: {text: 'Use the guide.', sources: [{url: 'https://wiki.seeedstudio.com/'}]},
        actions: {feedbackAvailable: true, supportAvailable: true},
        activity: [{step: 'understand', label: 'Understanding your question', elapsedMs: 29}],
      },
    });
    assert.equal(published.result.model, 'flash');
    assert.equal(published.result.activity[0].step, 'understand');
    assert.equal(JSON.stringify(published).includes('gemini-secret'), false);
    const storage = memoryStorage();
    const created = ensureConversation('agent', storage);
    const payload = buildDebugExport({
      apiMode: 'agent',
      storage,
      live: {
        conversationId: created.record.conversationId,
        apiMode: 'agent',
        upstream: 'mock',
        repository: {
          messages: [
            {
              message: {
                id: 'a1',
                role: 'assistant',
                content: [
                  {type: 'text', text: 'Use the guide.'},
                  {
                    type: 'data',
                    name: 'wiki-agent-turn',
                    data: {
                      conversationId: created.record.conversationId,
                      turnId: 'turn_saved',
                      attemptId: 'attempt_saved',
                      feedbackAvailable: true,
                      supportAvailable: true,
                      model: 'pro',
                      modelId: 'gemini-secret',
                    },
                  },
                ],
              },
            },
          ],
        },
      },
    });
    assert.equal(payload.version, WIKI_AI_VERSION);
    assert.equal(payload.version, '0.4.5-wiki-ai-chat-poc');
    assert.equal(payload.turns[0].model, 'pro');
    assert.equal(JSON.stringify(payload).includes('gemini-secret'), false);
    assert.equal(JSON.stringify(payload).includes('modelId'), false);
  });
});
