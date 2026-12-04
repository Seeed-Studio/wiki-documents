import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {createHistoryAdapter} from '../../../src/components/WikiAI/storage/historyAdapter.mjs';
import {
  STORAGE_KEY,
  conversationMessageCount,
  createCoalescedSaver,
  createConversationId,
  ensureConversation,
  readConversation,
  replaceConversation,
  saveSnapshot,
  toRuntimeRepository,
  updateConversationMode,
  upsertStoredMessage,
} from '../../../src/components/WikiAI/storage/conversation.mjs';

function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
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

function userItem(id, text, parentId = null) {
  return {
    parentId,
    message: {
      id,
      role: 'user',
      createdAt: new Date(1_700_000_000_000),
      content: [{type: 'text', text}],
    },
  };
}

function assistantItem(id, text, parentId, extras = {}) {
  return {
    parentId,
    message: {
      id,
      role: 'assistant',
      createdAt: new Date(1_700_000_000_100),
      status: extras.status || {type: 'complete', reason: 'stop'},
      metadata: extras.metadata,
      content: extras.content || [{type: 'text', id: 'answer', text}],
    },
  };
}

describe('conversation storage', {concurrency: false}, () => {
  it('starts empty, then keeps the same conversation id', () => {
    const storage = memoryStorage({'wiki-theme': 'keep'});
    const first = ensureConversation('mock', storage);
    assert.equal(first.status, 'saved');
    assert.equal(first.record.messages.length, 0);
    assert.match(first.record.conversationId, /^conv_[0-9a-f]{32}$/);
    const second = ensureConversation('real', storage);
    assert.equal(second.record.conversationId, first.record.conversationId);
    assert.equal(second.record.mode, 'mock');
    assert.equal(storage.getItem('wiki-theme'), 'keep');
    assert.equal(createConversationId() === first.record.conversationId, false);
  });

  it('saves and restores message order, sources, and progress', async () => {
    const storage = memoryStorage();
    const created = ensureConversation('mock', storage);
    const progress = {
      type: 'data',
      id: 'agent-progress',
      name: 'agent-progress',
      data: {
        steps: [{stepId: 'search_documentation', status: 'completed'}],
        startedAt: 1_000,
        finishedAt: 9_000,
        outcome: 'completed',
      },
    };
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'mock',
      storage,
      item: userItem('u1', 'What is XIAO ESP32S3?'),
    });
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'mock',
      storage,
      item: assistantItem('a1', 'It is a board.', 'u1', {
        content: [
          progress,
          {type: 'text', id: 'answer', text: 'It is a board.'},
          {
            type: 'source',
            sourceType: 'url',
            id: 'source-1',
            url: 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/',
            title: 'Getting Started',
          },
        ],
        metadata: {submittedFeedback: {type: 'positive'}},
      }),
    });
    const stored = readConversation(storage);
    assert.deepEqual(
      stored.record.messages.map((item) => item.message.id),
      ['u1', 'a1'],
    );
    const raw = storage.getItem(STORAGE_KEY);
    assert.equal(raw.includes('submittedFeedback'), false);
    assert.equal(raw.includes('apiKey'), false);
    assert.equal(raw.includes('Authorization'), false);
    const adapter = createHistoryAdapter({
      conversationId: created.record.conversationId,
      getMode: () => 'mock',
      storage,
    });
    const loaded = await adapter.load();
    assert.equal(loaded.unstable_resume, undefined);
    assert.deepEqual(
      loaded.messages.map((item) => item.message.id),
      ['u1', 'a1'],
    );
    assert.equal(loaded.messages[1].message.status.type, 'complete');
    const progressPart = loaded.messages[1].message.content.find((part) => part.type === 'data');
    assert.equal(progressPart.data.outcome, 'completed');
    assert.equal(progressPart.data.steps[0].status, 'completed');
    assert.equal(loaded.messages[1].message.content.filter((part) => part.type === 'source').length, 1);
    const again = await adapter.load();
    assert.equal(again.messages.length, loaded.messages.length);
  });

  it('marks a running answer interrupted without calling fetch', async () => {
    const storage = memoryStorage();
    const created = ensureConversation('mock', storage);
    const originalFetch = globalThis.fetch;
    let called = false;
    globalThis.fetch = () => {
      called = true;
      throw new Error('fetch should not run');
    };
    try {
      upsertStoredMessage({
        conversationId: created.record.conversationId,
        mode: 'mock',
        storage,
        item: userItem('u1', 'What is XIAO ESP32S3?'),
      });
      upsertStoredMessage({
        conversationId: created.record.conversationId,
        mode: 'mock',
        storage,
        item: assistantItem('a1', 'Partial answer', 'u1', {
          status: {type: 'running'},
          content: [
            {
              type: 'data',
              name: 'agent-progress',
              data: {
                steps: [
                  {stepId: 'understanding_request', status: 'completed'},
                  {stepId: 'search_documentation', status: 'running'},
                ],
                startedAt: 10,
                finishedAt: null,
                outcome: 'running',
              },
            },
            {type: 'text', id: 'answer', text: 'Partial answer'},
          ],
        }),
      });
      const adapter = createHistoryAdapter({
        conversationId: created.record.conversationId,
        getMode: () => 'mock',
        storage,
      });
      const loaded = await adapter.load();
      const assistant = loaded.messages[1].message;
      assert.equal(assistant.status.type, 'incomplete');
      assert.notEqual(assistant.status.type, 'complete');
      assert.equal(assistant.metadata.custom.wikiAiOutcome, 'interrupted');
      assert.equal(assistant.content.find((part) => part.type === 'text').text, 'Partial answer');
      const progress = assistant.content.find((part) => part.type === 'data').data;
      assert.equal(progress.outcome, 'interrupted');
      assert.equal(progress.steps[0].status, 'completed');
      assert.equal(progress.steps[1].status, 'cancelled');
      assert.equal(called, false);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it('drops secrets and keeps an unrelated storage key', () => {
    const storage = memoryStorage({'wiki-theme': 'keep'});
    const created = ensureConversation('mock', storage);
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'mock',
      storage,
      item: {
        parentId: null,
        message: {
          id: 'secret-system',
          role: 'system',
          content: [{type: 'text', text: 'system prompt Authorization: Bearer secret-token'}],
        },
      },
    });
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'mock',
      storage,
      item: assistantItem('a1', 'Visible answer', null, {
        content: [
          {type: 'text', id: 'answer', text: 'Visible answer'},
          {
            type: 'tool-call',
            toolCallId: 'call-1',
            toolName: 'search',
            args: {apiKey: 'super-secret-key'},
            argsText: '{"apiKey":"super-secret-key"}',
          },
          {type: 'reasoning', text: 'hidden chain of thought'},
          {type: 'source', sourceType: 'url', id: 'bad', url: 'javascript:alert(1)', title: 'Bad'},
        ],
        metadata: {custom: {authorization: 'Bearer secret-token'}},
      }),
    });
    const raw = storage.getItem(STORAGE_KEY);
    assert.equal(raw.includes('super-secret-key'), false);
    assert.equal(raw.includes('secret-token'), false);
    assert.equal(raw.includes('javascript:'), false);
    assert.equal(raw.includes('chain of thought'), false);
    assert.equal(raw.includes('Visible answer'), true);
    assert.equal(storage.getItem('wiki-theme'), 'keep');
  });

  it('clears the old conversation on new chat and ignores a stale write', () => {
    const storage = memoryStorage();
    const first = ensureConversation('mock', storage);
    upsertStoredMessage({
      conversationId: first.record.conversationId,
      mode: 'mock',
      storage,
      item: userItem('u1', 'OLD_HISTORY'),
    });
    const next = replaceConversation('mock', storage);
    assert.notEqual(next.record.conversationId, first.record.conversationId);
    assert.equal(next.record.messages.length, 0);
    const stale = upsertStoredMessage({
      conversationId: first.record.conversationId,
      mode: 'mock',
      storage,
      item: userItem('u2', 'STALE_WRITE'),
    });
    assert.equal(stale.status, 'stale');
    const current = readConversation(storage);
    assert.equal(current.record.conversationId, next.record.conversationId);
    assert.equal(current.record.messages.length, 0);
    assert.equal(storage.getItem(STORAGE_KEY).includes('OLD_HISTORY'), false);
    assert.equal(storage.getItem(STORAGE_KEY).includes('STALE_WRITE'), false);
  });

  it('switches mode by replacing history and restores the saved mode', () => {
    const storage = memoryStorage();
    const created = ensureConversation('mock', storage);
    const updated = updateConversationMode('real', storage);
    assert.equal(updated.ok, true);
    assert.equal(updated.record.conversationId, created.record.conversationId);
    assert.equal(ensureConversation('mock', storage).record.mode, 'real');
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'real',
      storage,
      item: userItem('u1', 'SEARCH_HISTORY'),
    });
    const replaced = replaceConversation('mock', storage);
    assert.equal(replaced.record.mode, 'mock');
    assert.notEqual(replaced.record.conversationId, created.record.conversationId);
    assert.equal(storage.getItem(STORAGE_KEY).includes('SEARCH_HISTORY'), false);
    assert.equal(conversationMessageCount(storage), 0);
  });

  it('degrades when storage is corrupt, unknown, unavailable, full, or too large', () => {
    const corrupt = memoryStorage({[STORAGE_KEY]: '{'});
    const corruptRead = readConversation(corrupt);
    assert.equal(corruptRead.status, 'corrupt');
    const ensured = ensureConversation('mock', corrupt);
    assert.equal(ensured.status, 'corrupt');
    assert.equal(corrupt.getItem(STORAGE_KEY), '{');
    const replacedCorrupt = saveSnapshot({
      conversationId: ensured.record.conversationId,
      mode: 'mock',
      storage: corrupt,
      repository: {headId: 'u1', messages: [userItem('u1', 'Recovered')]},
    });
    assert.equal(replacedCorrupt.ok, true);
    assert.equal(readConversation(corrupt).record.messages[0].message.content[0].text, 'Recovered');

    const unknown = memoryStorage({
      [STORAGE_KEY]: JSON.stringify({schemaVersion: 2, conversationId: 'conv_future', messages: [{secret: true}]}),
    });
    assert.equal(readConversation(unknown).status, 'unknown_version');
    const unknownBoot = ensureConversation('mock', unknown);
    const kept = saveSnapshot({
      conversationId: unknownBoot.record.conversationId,
      mode: 'mock',
      storage: unknown,
      repository: {headId: 'u1', messages: [userItem('u1', 'Should not replace')]},
    });
    assert.equal(kept.status, 'unknown_version');
    assert.equal(unknown.getItem(STORAGE_KEY).includes('schemaVersion":2'), true);
    const cleared = replaceConversation('mock', unknown);
    assert.equal(cleared.ok, true);
    assert.equal(readConversation(unknown).record.schemaVersion, 1);

    const denied = {
      getItem() {
        throw new Error('denied');
      },
      setItem() {
        throw new Error('denied');
      },
    };
    assert.equal(ensureConversation('mock', denied).status, 'unavailable');

    const booted = ensureConversation('mock', memoryStorage());
    const quotaBacking = memoryStorage({
      [STORAGE_KEY]: JSON.stringify(booted.record),
    });
    const beforeQuota = quotaBacking.getItem(STORAGE_KEY);
    const quota = {
      getItem: (key) => quotaBacking.getItem(key),
      setItem() {
        const error = new Error('quota');
        error.name = 'QuotaExceededError';
        throw error;
      },
    };
    const quotaResult = saveSnapshot({
      conversationId: booted.record.conversationId,
      mode: 'mock',
      storage: quota,
      repository: {headId: 'u1', messages: [userItem('u1', 'new')]},
    });
    assert.equal(quotaResult.status, 'quota');
    assert.equal(quotaBacking.getItem(STORAGE_KEY), beforeQuota);

    const limited = memoryStorage();
    const small = ensureConversation('mock', limited);
    upsertStoredMessage({
      conversationId: small.record.conversationId,
      mode: 'mock',
      storage: limited,
      item: userItem('u1', 'short'),
    });
    const before = limited.getItem(STORAGE_KEY);
    const tooLarge = saveSnapshot({
      conversationId: small.record.conversationId,
      mode: 'mock',
      storage: limited,
      maxChars: 80,
      repository: {headId: 'u2', messages: [userItem('u2', 'x'.repeat(400))]},
    });
    assert.equal(tooLarge.status, 'too_large');
    assert.equal(limited.getItem(STORAGE_KEY), before);
  });

  it('coalesces streaming saves and does not let an older snapshot win', () => {
    const storage = memoryStorage();
    const created = ensureConversation('mock', storage);
    let scheduled = null;
    const saver = createCoalescedSaver({
      delay: 400,
      schedule(callback) {
        scheduled = callback;
        return 1;
      },
      cancel() {
        scheduled = null;
      },
      write(record, claimedRevision) {
        return saveSnapshot({
          conversationId: record.conversationId,
          mode: 'mock',
          storage,
          repository: record.repository,
          claimedRevision,
        });
      },
    });
    saver.save({
      conversationId: created.record.conversationId,
      repository: {messages: [userItem('u1', 'first')]},
    });
    saver.save({
      conversationId: created.record.conversationId,
      repository: {messages: [userItem('u1', 'latest partial')]},
    });
    assert.equal(readConversation(storage).record.messages.length, 0);
    scheduled();
    assert.equal(readConversation(storage).record.messages[0].message.content[0].text, 'latest partial');
    saver.save(
      {
        conversationId: created.record.conversationId,
        repository: {messages: [userItem('u1', 'settled')]},
      },
      {immediate: true},
    );
    assert.equal(readConversation(storage).record.messages[0].message.content[0].text, 'settled');
    const revived = toRuntimeRepository(readConversation(storage).record);
    assert.equal(revived.messages[0].message.content[0].text, 'settled');
  });

  it('does not replace a saved conversation with an empty snapshot', () => {
    const storage = memoryStorage();
    const created = ensureConversation('agent', storage);
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'agent',
      storage,
      item: userItem('u1', 'KEEP_ME'),
    });
    const blocked = saveSnapshot({
      conversationId: created.record.conversationId,
      mode: 'agent',
      storage,
      repository: {headId: null, messages: []},
      agentSession: {status: 'active', server: true, integration: {upstream: 'mock'}},
    });
    assert.equal(blocked.skipped, true);
    assert.equal(readConversation(storage).record.messages[0].message.content[0].text, 'KEEP_ME');
    assert.equal(storage.getItem(STORAGE_KEY).includes('KEEP_ME'), true);
  });

  it('keeps a pending snapshot when an immediate empty save is skipped', () => {
    const storage = memoryStorage();
    const created = ensureConversation('mock', storage);
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'mock',
      storage,
      item: userItem('u1', 'ALREADY_SAVED'),
    });
    let scheduled = null;
    const saver = createCoalescedSaver({
      delay: 400,
      schedule(callback) {
        scheduled = callback;
        return 1;
      },
      cancel() {
        scheduled = null;
      },
      write(record, claimedRevision) {
        return saveSnapshot({
          conversationId: record.conversationId,
          mode: 'mock',
          storage,
          repository: record.repository,
          claimedRevision,
        });
      },
    });
    saver.save({
      conversationId: created.record.conversationId,
      repository: {messages: [userItem('u1', 'PENDING_PARTIAL')]},
    });
    const immediate = saver.save(
      {
        conversationId: created.record.conversationId,
        repository: {messages: []},
      },
      {immediate: true},
    );
    assert.equal(immediate.ok, true);
    assert.equal(readConversation(storage).record.messages[0].message.content[0].text, 'PENDING_PARTIAL');
    assert.equal(scheduled, null);
  });

  it('does not let a delayed save from the previous chat replace the new one', () => {
    const storage = memoryStorage();
    const created = ensureConversation('mock', storage);
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'mock',
      storage,
      item: userItem('u1', 'OLD_SESSION'),
    });
    let scheduled = null;
    const saver = createCoalescedSaver({
      delay: 400,
      schedule(callback) {
        scheduled = callback;
        return 1;
      },
      cancel() {
        scheduled = null;
      },
      write(record, claimedRevision) {
        return saveSnapshot({
          conversationId: record.conversationId,
          mode: record.mode,
          storage,
          repository: record.repository,
          claimedRevision,
        });
      },
    });
    saver.save({
      conversationId: created.record.conversationId,
      mode: 'mock',
      repository: {messages: [userItem('u1', 'OLD_SESSION'), userItem('u2', 'LATE_OLD')]},
    });
    const next = replaceConversation('mock', storage);
    scheduled();
    const current = readConversation(storage);
    assert.equal(current.record.conversationId, next.record.conversationId);
    assert.equal(current.record.messages.length, 0);
    assert.equal(storage.getItem(STORAGE_KEY).includes('OLD_SESSION'), false);
    assert.equal(storage.getItem(STORAGE_KEY).includes('LATE_OLD'), false);
  });

  it('restores an activity snapshot and still reads an older progress record', async () => {
    const storage = memoryStorage();
    const created = ensureConversation('agent', storage);
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'agent',
      storage,
      item: userItem('u1', 'How do I connect this board?'),
    });
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'agent',
      storage,
      item: assistantItem('a-old', 'Older answer', 'u1', {
        content: [
          {
            type: 'data',
            name: 'agent-progress',
            data: {
              steps: [{stepId: 'search_documentation', status: 'completed'}],
              startedAt: 10,
              finishedAt: 80,
              outcome: 'completed',
            },
          },
          {type: 'text', id: 'answer', text: 'Older answer'},
        ],
      }),
    });
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'agent',
      storage,
      item: assistantItem('a-live', 'Partial answer', 'a-old', {
        status: {type: 'running'},
        content: [
          {
            type: 'data',
            name: 'agent-progress',
            data: {
              source: 'activity',
              phase: 'generating',
              steps: [
                {stepId: 'understand', status: 'completed', elapsedMs: 29, label: 'SECRET_LABEL', plan: 'hidden'},
                {stepId: 'write', status: 'completed', elapsedMs: 27221},
              ],
              startedAt: 100,
              finishedAt: null,
              outcome: 'running',
            },
          },
          {type: 'text', id: 'answer', text: 'Partial answer'},
        ],
      }),
    });
    const raw = storage.getItem(STORAGE_KEY);
    assert.equal(raw.includes('SECRET_LABEL'), false);
    assert.equal(raw.includes('hidden'), false);
    assert.equal(raw.includes('Older answer'), true);
    const adapter = createHistoryAdapter({
      conversationId: created.record.conversationId,
      getMode: () => 'agent',
      storage,
    });
    const loaded = await adapter.load();
    const older = loaded.messages[1].message.content.find((part) => part.type === 'data').data;
    assert.equal(older.outcome, 'completed');
    assert.equal(older.steps[0].stepId, 'search_documentation');
    assert.equal(older.source, undefined);
    const current = loaded.messages[2].message.content.find((part) => part.type === 'data').data;
    assert.equal(current.outcome, 'interrupted');
    assert.deepEqual(
      current.steps.map((step) => step.stepId),
      ['understand', 'write'],
    );
    assert.equal(current.steps.every((step) => step.status === 'completed'), true);
    assert.equal(loaded.messages[2].message.content.find((part) => part.type === 'text').text, 'Partial answer');
  });
});
