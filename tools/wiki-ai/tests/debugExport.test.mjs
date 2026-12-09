import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {buildDebugExport, copyDebugExport, setDebugLiveSource, WIKI_AI_VERSION} from '../../../src/components/WikiAI/api/debugExport.mjs';
import {isWikiAiDevTestPanel} from '../../../src/components/WikiAI/api/devPanel.mjs';
import {LOCALES, dictionaryKeys, missingLocaleKeys, translate} from '../../../src/components/WikiAI/i18n.mjs';
import {STORAGE_KEY, ensureConversation, upsertStoredMessage} from '../../../src/components/WikiAI/storage/conversation.mjs';

const EXPORTED_AT = new Date('2026-12-01T02:11:00.000Z');
const QUESTION_AT = new Date('2026-12-01T02:00:00.000Z');
const ANSWER_AT = new Date('2026-12-01T02:00:04.000Z');
const TOP_KEYS = [
  'version',
  'exportedAt',
  'timeZone',
  'utcOffsetMinutes',
  'locale',
  'apiMode',
  'upstream',
  'conversationId',
  'turns',
];
const TURN_KEYS = [
  'question',
  'answer',
  'status',
  'reason',
  'error',
  'turnId',
  'attemptId',
  'questionAt',
  'answerAt',
  'durationMs',
  'sources',
];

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

function textPart(text) {
  return {type: 'text', id: 'text', text};
}

function userMessage(id, text, createdAt = QUESTION_AT) {
  return {
    parentId: null,
    message: {id, role: 'user', createdAt, content: [textPart(text)]},
  };
}

function assistantMessage(id, parentId, text, extras = {}) {
  return {
    parentId,
    message: {
      id,
      role: 'assistant',
      createdAt: extras.createdAt === undefined ? ANSWER_AT : extras.createdAt,
      status: extras.status || {type: 'complete', reason: 'stop'},
      content: extras.content || [textPart(text)],
      metadata: extras.metadata,
    },
  };
}

describe('debug export', {concurrency: false}, () => {
  it('exports a whitelist for a multi-turn conversation', () => {
    setDebugLiveSource(null);
    const storage = memoryStorage();
    const created = ensureConversation('agent', storage);
    const conversationId = created.record.conversationId;
    const repository = {
      messages: [
        userMessage('u1', 'How do I blink an LED?'),
        assistantMessage('a1', 'u1', 'Use `digitalWrite`.', {
          metadata: {
            custom: {authorization: 'Bearer live-header', apiKey: 'sk-live-metadata', conversationToken: 'token-live'},
          },
          content: [
            {
              type: 'data',
              name: 'agent-progress',
              data: {startedAt: 1_000, finishedAt: 4_000, outcome: 'completed', steps: []},
            },
            textPart('Use `digitalWrite`.'),
            {
              type: 'source',
              sourceType: 'url',
              id: 'source-1',
              url: 'https://wiki.seeedstudio.com/xiao/',
              title: 'XIAO',
            },
            {
              type: 'source',
              sourceType: 'url',
              url: 'javascript:alert(1)',
              title: 'Bad',
            },
            {
              type: 'data',
              name: 'wiki-agent-turn',
              data: {
                conversationId,
                turnId: 'turn_blink',
                attemptId: 'attempt_blink',
                feedbackAvailable: true,
                supportAvailable: false,
                rating: null,
                trace: 'internal-trace-should-not-export',
              },
            },
          ],
        }),
        userMessage('u2', 'And the button?', new Date('2026-12-01T02:05:00.000Z')),
        assistantMessage('a2', 'u2', '', {
          createdAt: null,
          status: {type: 'running'},
          content: [textPart('Still writing')],
        }),
      ],
    };
    const payload = buildDebugExport({
      locale: 'cn',
      apiMode: 'agent',
      now: EXPORTED_AT,
      storage,
      live: {conversationId, apiMode: 'agent', upstream: 'real', repository},
    });
    assert.deepEqual(Object.keys(payload), TOP_KEYS);
    assert.equal(payload.version, WIKI_AI_VERSION);
    assert.equal(payload.version, '0.4.7-wiki-ai-chat-poc');
    assert.equal(payload.exportedAt, '2026-12-01T02:11:00.000Z');
    assert.equal(typeof payload.timeZone === 'string' || payload.timeZone === null, true);
    assert.equal(Number.isFinite(payload.utcOffsetMinutes) || payload.utcOffsetMinutes === null, true);
    assert.equal(payload.locale, 'cn');
    assert.equal(payload.apiMode, 'agent');
    assert.equal(payload.upstream, 'real');
    assert.equal(payload.conversationId, conversationId);
    assert.equal(payload.turns.length, 2);
    assert.deepEqual(Object.keys(payload.turns[0]), TURN_KEYS);
    assert.equal(payload.turns[0].question, 'How do I blink an LED?');
    assert.equal(payload.turns[0].answer, 'Use `digitalWrite`.');
    assert.equal(payload.turns[0].status, 'complete');
    assert.equal(payload.turns[0].reason, 'stop');
    assert.equal(payload.turns[0].error, null);
    assert.equal(payload.turns[0].turnId, 'turn_blink');
    assert.equal(payload.turns[0].attemptId, 'attempt_blink');
    assert.equal(payload.turns[0].questionAt, '2026-12-01T02:00:00.000Z');
    assert.equal(payload.turns[0].answerAt, '2026-12-01T02:00:04.000Z');
    assert.equal(payload.turns[0].durationMs, 3000);
    assert.deepEqual(payload.turns[0].sources, [{title: 'XIAO', url: 'https://wiki.seeedstudio.com/xiao/'}]);
    assert.equal(payload.turns[1].question, 'And the button?');
    assert.equal(payload.turns[1].answer, 'Still writing');
    assert.equal(payload.turns[1].status, 'running');
    assert.equal(payload.turns[1].turnId, null);
    assert.equal(payload.turns[1].attemptId, null);
    assert.equal(payload.turns[1].answerAt, null);
    assert.equal(payload.turns[1].durationMs, null);
    const raw = JSON.stringify(payload);
    assert.equal(raw.includes('internal-trace-should-not-export'), false);
    assert.equal(raw.includes('javascript:'), false);
    assert.equal(raw.includes('feedbackAvailable'), false);
    assert.equal(raw.includes('live-header'), false);
    assert.equal(raw.includes('sk-live-metadata'), false);
    assert.equal(raw.includes('token-live'), false);
    assert.equal(raw.includes('apiKey'), false);
    assert.equal(raw.includes('conversationToken'), false);
  });

  it('exports stopped and failed answers without inventing missing fields', () => {
    setDebugLiveSource(null);
    const storage = memoryStorage();
    const created = ensureConversation('mock', storage);
    const payload = buildDebugExport({
      locale: null,
      apiMode: 'mock',
      now: EXPORTED_AT,
      storage,
      live: {
        conversationId: created.record.conversationId,
        apiMode: 'mock',
        upstream: 'real',
        repository: {
          messages: [
            userMessage('u1', 'Stop this'),
            assistantMessage('a1', 'u1', 'Partial', {
              createdAt: undefined,
              status: {type: 'incomplete', reason: 'cancelled'},
              content: [textPart('Partial')],
            }),
            userMessage('u2', 'Then fail', new Date('2026-12-01T02:06:00.000Z')),
            assistantMessage('a2', 'u2', '', {
              status: {
                type: 'incomplete',
                reason: 'error',
                error: 'Bearer sk-live-secret\n    at Module.run (C:\\secret\\stack.js:1:1)',
              },
              content: [],
            }),
          ],
        },
      },
    });
    assert.equal(payload.apiMode, 'mock');
    assert.equal(payload.upstream, null);
    assert.equal(payload.locale, null);
    assert.equal(payload.turns[0].status, 'incomplete');
    assert.equal(payload.turns[0].reason, 'cancelled');
    assert.equal(payload.turns[0].answer, 'Partial');
    assert.equal(payload.turns[0].durationMs, null);
    assert.equal(payload.turns[0].turnId, null);
    assert.equal(payload.turns[1].status, 'incomplete');
    assert.equal(payload.turns[1].reason, 'error');
    assert.equal(payload.turns[1].error, 'The response did not finish.');
    assert.equal(payload.turns[1].answer, '');
    const raw = JSON.stringify(payload);
    assert.equal(raw.includes('sk-live-secret'), false);
    assert.equal(raw.includes('stack.js'), false);
    assert.equal(raw.includes('Bearer'), false);
  });

  it('exports an empty session and ignores secrets stored beside the conversation', () => {
    setDebugLiveSource(null);
    const storage = memoryStorage();
    const created = ensureConversation('agent', storage);
    created.record.apiKey = 'sk-storage-secret';
    created.record.conversationToken = 'conversation-token-secret';
    created.record.cookie = 'wiki_ai_visitor=visitor-secret';
    created.record.authorization = 'Bearer header-secret';
    created.record.agentSession.support = {
      attempt_1: {email: 'person@example.com', name: 'Ada Lovelace', note: 'private note'},
    };
    storage.setItem(STORAGE_KEY, JSON.stringify(created.record));
    const payload = buildDebugExport({
      locale: 'en',
      apiMode: 'agent',
      now: EXPORTED_AT,
      storage,
      live: null,
    });
    assert.equal(payload.conversationId, created.record.conversationId);
    assert.equal(payload.upstream, 'mock');
    assert.deepEqual(payload.turns, []);
    const raw = JSON.stringify(payload);
    assert.equal(raw.includes('sk-storage-secret'), false);
    assert.equal(raw.includes('conversation-token-secret'), false);
    assert.equal(raw.includes('visitor-secret'), false);
    assert.equal(raw.includes('header-secret'), false);
    assert.equal(raw.includes('person@example.com'), false);
    assert.equal(raw.includes('Ada Lovelace'), false);
    assert.equal(raw.includes('private note'), false);
    assert.equal(raw.includes('apiKey'), false);
    assert.equal(raw.includes('conversationToken'), false);
    assert.equal(raw.includes('authorization'), false);
  });

  it('prefers a saved conversation when the live runtime has not loaded it', () => {
    setDebugLiveSource(null);
    const storage = memoryStorage();
    const created = ensureConversation('agent', storage);
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'agent',
      storage,
      item: {
        parentId: null,
        message: {
          id: 'u1',
          role: 'user',
          createdAt: QUESTION_AT,
          content: [textPart('Saved question')],
        },
      },
    });
    const payload = buildDebugExport({
      locale: 'zh-CN',
      apiMode: 'agent',
      now: EXPORTED_AT,
      storage,
      live: {conversationId: created.record.conversationId, apiMode: 'agent', upstream: 'mock', repository: {messages: []}},
    });
    assert.equal(payload.turns.length, 1);
    assert.equal(payload.turns[0].question, 'Saved question');
    assert.equal(payload.turns[0].answer, null);
    assert.equal(payload.turns[0].status, null);
  });

  it('reports a failed copy and does not report success when clipboard rejects', async () => {
    let written = '';
    const copied = await copyDebugExport({version: WIKI_AI_VERSION}, {
      writeText(value) {
        written = value;
        return Promise.resolve();
      },
    });
    assert.equal(copied, 'copied');
    assert.equal(written.includes(WIKI_AI_VERSION), true);
    const missing = await copyDebugExport({version: WIKI_AI_VERSION}, null);
    assert.equal(missing, 'failed');
    const rejected = await copyDebugExport({version: WIKI_AI_VERSION}, {
      writeText() {
        return Promise.reject(new Error('denied'));
      },
    });
    assert.equal(rejected, 'failed');
  });

  it('keeps the five locales and hides the test panel outside local development', () => {
    const keys = ['test.copyDebug', 'test.copyDebugHint', 'test.copyDebugCopied', 'test.copyDebugFailed'];
    for (const key of keys) {
      assert.equal(dictionaryKeys().includes(key), true);
    }
    for (const locale of LOCALES) {
      assert.deepEqual(missingLocaleKeys(locale), []);
      for (const key of keys) {
        const text = translate(locale, key);
        assert.equal(text.length > 0, true);
        assert.notEqual(text, key);
      }
    }
    assert.equal(isWikiAiDevTestPanel({nodeEnv: 'production', hostname: '127.0.0.1'}), false);
    assert.equal(isWikiAiDevTestPanel({nodeEnv: 'production', hostname: 'localhost'}), false);
    assert.equal(isWikiAiDevTestPanel({nodeEnv: 'development', hostname: 'wiki.seeedstudio.com'}), false);
    assert.equal(isWikiAiDevTestPanel({nodeEnv: 'development', hostname: '127.0.0.1'}), true);
    assert.equal(isWikiAiDevTestPanel({nodeEnv: 'development', hostname: 'localhost'}), true);
  });
});
