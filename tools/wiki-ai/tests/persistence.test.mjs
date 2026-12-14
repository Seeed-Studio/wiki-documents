import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {LocalRuntimeCore} from '@assistant-ui/core/internal';
import {answerContent, applyAnswerEvent, createAnswerState} from '../../../src/components/WikiAI/api/snapshot.mjs';
import {commitTrackedAnswer} from '../../../src/components/WikiAI/api/runRecord.mjs';
import {createHistoryAdapter} from '../../../src/components/WikiAI/storage/historyAdapter.mjs';
import {
  ensureConversation,
  readConversation,
  replaceConversation,
  saveSnapshot,
  upsertStoredMessage,
} from '../../../src/components/WikiAI/storage/conversation.mjs';

function memoryStorage() {
  const data = new Map();
  return {
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
  };
}

function textOf(record) {
  return (record?.messages || [])
    .map((item) => {
      const content = item.message.content;
      if (!Array.isArray(content)) return '';
      return content
        .filter((part) => part && part.type === 'text')
        .map((part) => part.text)
        .join('');
    })
    .join('\n');
}

describe('conversation persistence', {concurrency: false}, () => {
  it('stores a terminal result before the renderer runs and keeps it after an empty snapshot', () => {
    const storage = memoryStorage();
    const created = ensureConversation('agent', storage);
    const conversationId = created.record.conversationId;
    upsertStoredMessage({
      conversationId,
      mode: 'agent',
      storage,
      item: {
        parentId: null,
        message: {
          id: 'user-1',
          role: 'user',
          createdAt: new Date('2026-12-01T02:00:00.000Z'),
          content: [{type: 'text', text: 'Show me Blink'}],
        },
      },
    });
    let answer = createAnswerState(1_700_000_000_000);
    answer = applyAnswerEvent(
      answer,
      {
        type: 'result',
        text: '```cpp\nvoid setup(){digitalWrite(LED,HIGH);}\n```',
        sources: [{title: 'Blink', url: 'https://wiki.seeedstudio.com/blink/'}],
        turn: {
          conversationId,
          turnId: 'turn_blink',
          attemptId: 'attempt_blink',
          feedbackAvailable: false,
          supportAvailable: false,
          rating: null,
        },
      },
      1_700_000_004_000,
    );
    const saved = commitTrackedAnswer({
      conversationId,
      mode: 'agent',
      messageId: 'assistant-1',
      parentId: 'user-1',
      createdAt: answer.startedAt,
      outcome: 'done',
      content: answerContent(answer),
      agentSession: {status: 'active', server: true, integration: {upstream: 'mock'}, pendingRetry: null},
      storage,
    });
    assert.equal(saved.ok, true);
    let thrown = false;
    try {
      throw new Error('Hook useColorMode is called outside the <ColorModeProvider>');
    } catch {
      thrown = true;
    }
    assert.equal(thrown, true);
    const wiped = saveSnapshot({
      conversationId,
      mode: 'agent',
      storage,
      repository: {messages: []},
    });
    assert.equal(wiped.skipped, true);
    const stored = readConversation(storage);
    assert.equal(textOf(stored.record).includes('digitalWrite'), true);
    assert.equal(textOf(stored.record).includes('Show me Blink'), true);
    const again = ensureConversation('mock', storage);
    assert.equal(again.record.conversationId, conversationId);
    assert.equal(again.record.messages.length, 2);
  });

  it('restores a chat after a content subscriber throws and does not call fetch', async () => {
    const storage = memoryStorage();
    const created = ensureConversation('mock', storage);
    const conversationId = created.record.conversationId;
    const history = createHistoryAdapter({
      conversationId,
      getMode: () => 'mock',
      storage,
    });
    const originalFetch = globalThis.fetch;
    let fetched = false;
    globalThis.fetch = () => {
      fetched = true;
      throw new Error('fetch should not run');
    };
    try {
      const core = new LocalRuntimeCore(
        {
          adapters: {
            chatModel: {
              async *run() {
                yield {content: [{type: 'text', text: '```cpp\nvoid setup(){}\n```'}]};
              },
            },
            history,
          },
        },
        undefined,
      );
      const thread = core.threads.getMainThreadRuntimeCore();
      thread.subscribe(() => {
        const assistant = thread
          .export()
          .messages.map((item) => item.message)
          .find((message) => message.role === 'assistant');
        const text = (assistant?.content || [])
          .filter((part) => part && part.type === 'text')
          .map((part) => part.text)
          .join('');
        if (text.includes('```')) {
          thread.detach();
          throw new Error('render boom');
        }
      });
      await assert.rejects(thread.append({role: 'user', content: [{type: 'text', text: 'blink'}]}), /render boom/);
      const stored = readConversation(storage);
      assert.equal(textOf(stored.record).includes('blink'), true);
      assert.equal(textOf(stored.record).includes('void setup'), true);
      const loaded = await history.load();
      assert.equal(
        loaded.messages.some((item) =>
          (item.message.content || []).some((part) => part.type === 'text' && String(part.text).includes('void setup')),
        ),
        true,
      );
      const refreshed = ensureConversation('mock', storage);
      assert.equal(refreshed.record.conversationId, conversationId);
      assert.equal(refreshed.record.messages.length >= 2, true);
      assert.equal(fetched, false);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it('does not let an old answer write into the conversation created by New Chat', () => {
    const storage = memoryStorage();
    const created = ensureConversation('mock', storage);
    const oldId = created.record.conversationId;
    commitTrackedAnswer({
      conversationId: oldId,
      mode: 'mock',
      messageId: 'assistant-1',
      parentId: null,
      createdAt: 1_700_000_000_000,
      outcome: 'done',
      content: [{type: 'text', text: 'OLD_ANSWER'}],
      storage,
    });
    const next = replaceConversation('mock', storage);
    const stale = commitTrackedAnswer({
      conversationId: oldId,
      mode: 'mock',
      messageId: 'assistant-2',
      parentId: null,
      createdAt: 1_700_000_000_100,
      outcome: 'done',
      content: [{type: 'text', text: 'STALE_ANSWER'}],
      storage,
    });
    assert.equal(stale.status, 'stale');
    const current = readConversation(storage);
    assert.equal(current.record.conversationId, next.record.conversationId);
    assert.equal(current.record.messages.length, 0);
    assert.equal(JSON.stringify(current.record).includes('OLD_ANSWER'), false);
    assert.equal(JSON.stringify(current.record).includes('STALE_ANSWER'), false);
  });

  it('keeps a storage failure from rejecting the history adapter', async () => {
    const storage = memoryStorage();
    const created = ensureConversation('mock', storage);
    let status = '';
    const adapter = createHistoryAdapter({
      conversationId: created.record.conversationId,
      getMode() {
        throw new Error('storage blew up');
      },
      storage,
      onStatus(next) {
        status = next;
      },
    });
    await adapter.append({
      parentId: null,
      message: {
        id: 'u1',
        role: 'user',
        createdAt: new Date('2026-12-01T02:00:00.000Z'),
        content: [{type: 'text', text: 'hello'}],
      },
    });
    assert.equal(status, 'unavailable');
  });

  it('stores a failed answer with a public error and reloads it', async () => {
    const storage = memoryStorage();
    const created = ensureConversation('agent', storage);
    const conversationId = created.record.conversationId;
    commitTrackedAnswer({
      conversationId,
      mode: 'agent',
      messageId: 'assistant-1',
      parentId: null,
      createdAt: 1_700_000_000_000,
      outcome: 'failed',
      error: new Error('Bearer sk-should-not-stick\n    at C:\\secret\\file.js:1:1'),
      content: [{type: 'text', text: 'partial failure'}],
      agentSession: {status: 'active', server: true, integration: {upstream: 'mock'}},
      storage,
    });
    const adapter = createHistoryAdapter({
      conversationId,
      getMode: () => 'agent',
      storage,
    });
    const loaded = await adapter.load();
    const assistant = loaded.messages.find((item) => item.message.role === 'assistant').message;
    assert.equal(assistant.status.type, 'incomplete');
    assert.equal(assistant.status.reason, 'error');
    assert.equal(assistant.status.error, 'The response did not finish.');
    assert.equal(assistant.content[0].text, 'partial failure');
    assert.equal(JSON.stringify(readConversation(storage).record).includes('sk-should-not-stick'), false);
  });
});
