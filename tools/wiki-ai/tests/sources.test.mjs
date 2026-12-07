import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {NdjsonStreamParser} from '../../../src/components/WikiAI/api/ndjson.mjs';
import {buildDebugExport} from '../../../src/components/WikiAI/api/debugExport.mjs';
import {answerContent, applyAnswerEvent, createAnswerState, safeReplySources} from '../../../src/components/WikiAI/api/snapshot.mjs';
import {ensureConversation, readConversation, upsertStoredMessage} from '../../../src/components/WikiAI/storage/conversation.mjs';
import {createAgentMock, createPublicEventStream, publicAgentEvent} from '../agentMock.cjs';

const GUIDE = 'https://wiki.seeedstudio.com/Example-Guide/';
const JETSON = 'https://wiki.seeedstudio.com/Jetson/';

function memoryStorage() {
  const data = new Map();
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

function resultEvent(sources) {
  return {
    type: 'result',
    result: {
      conversationId: 'conv_example',
      turnId: 'turn_example',
      attemptId: 'attempt_example',
      reply: {text: 'Use the guide.', sources},
      actions: {feedbackAvailable: true, supportAvailable: false},
    },
  };
}

const MIXED = [
  {
    id: 'E1',
    title: '页面标题',
    url: GUIDE,
    needId: 'n1',
    provenance: {route: 'legacy-wiki', url: 'https://secret.internal/a'},
  },
  {
    id: 'E2',
    title: 'secret.pdf',
    url: null,
    needId: 'n2',
    source: 'Technical Support FAQ',
    provenance: {path: '/srv/private/secret.pdf', url: 'https://secret.internal/b'},
  },
  {
    id: 'E3',
    title: 'workbook-internal',
    url: JETSON,
    source: 'Jetson workbook',
    needId: 'n3',
  },
  {
    id: 'E4',
    title: 'catalog.csv',
    url: null,
    source: 'Bazaar catalog',
  },
  {
    id: 'E5',
    title: 'https://wiki.seeedstudio.com/Should-Not-Become-A-Link/',
    url: null,
    source: 'Private notes',
    provenance: {url: 'https://wiki.seeedstudio.com/Should-Not-Become-A-Link/'},
  },
  {
    id: 'E6',
    url: 'javascript:alert(1)',
    source: 'Technical Support FAQ',
    title: 'https://wiki.seeedstudio.com/Ignored/',
  },
  {id: '../secret', url: 'https://wiki.seeedstudio.com/ok/'},
  {id: 'E1', url: 'https://wiki.seeedstudio.com/Duplicate/', source: 'Bill of materials'},
  {id: 'E8', url: GUIDE, title: 'same page'},
  {url: 'https://wiki.seeedstudio.com/'},
  {href: 'https://wiki.seeedstudio.com/guide'},
  'https://wiki.seeedstudio.com/plain',
  {id: 'E9', url: 'http://wiki.seeedstudio.com/Guide/'},
  {note: 'hidden', title: 'https://wiki.seeedstudio.com/hidden/'},
  {id: 'E12', url: null, source: 'Bill of materials', title: 'https://secret.internal/bom.csv'},
  {id: 'E11', url: 'https://wiki.seeedstudio.com/faq/', source: 'Technical Support FAQ', title: 'internal-faq'},
];

const PUBLIC_MIXED = [
  {id: 'E1', url: GUIDE},
  {id: 'E2', kind: 'knowledge-base', url: null},
  {id: 'E3', url: JETSON},
  {id: 'E4', kind: 'knowledge-base', url: null},
  {id: 'E8', url: GUIDE},
  {url: 'https://wiki.seeedstudio.com/'},
  {url: 'https://wiki.seeedstudio.com/guide'},
  {url: 'https://wiki.seeedstudio.com/plain'},
  {id: 'E9', url: 'http://wiki.seeedstudio.com/Guide/'},
  {id: 'E12', kind: 'knowledge-base', url: null},
  {id: 'E11', url: 'https://wiki.seeedstudio.com/faq/'},
];

function withTitles(sources) {
  return sources.map((source) => (source.kind === 'knowledge-base' ? source : {...source, title: source.url}));
}

describe('knowledge-base sources', {concurrency: false}, () => {
  it('publishes public links and whitelisted sources without internal metadata', () => {
    const event = publicAgentEvent(resultEvent(MIXED));
    assert.equal(event.result.reply.text, 'Use the guide.');
    assert.deepEqual(event.result.reply.sources, PUBLIC_MIXED);
    const encoded = JSON.stringify(event.result.reply.sources);
    for (const secret of [
      '页面标题',
      'secret.pdf',
      'needId',
      'n1',
      'legacy-wiki',
      'secret.internal',
      'workbook-internal',
      'catalog.csv',
      'Private notes',
      'Should-Not-Become-A-Link',
      'javascript',
      'Technical Support FAQ',
      'Jetson workbook',
      'Bazaar catalog',
      'Bill of materials',
      '/srv/private',
      'internal-faq',
    ]) {
      assert.equal(encoded.includes(secret), false, secret);
    }
    assert.equal(publicAgentEvent(resultEvent([{id: 'E2', kind: 'knowledge-base', url: null}])).result.reply.sources.length, 0);
    const empty = publicAgentEvent(resultEvent([{url: null, source: 'Nope'}]));
    assert.equal(empty.result.reply.text, 'Use the guide.');
    assert.deepEqual(empty.result.reply.sources, []);
  });

  it('keeps the terminal reply sources and does not guess a link from other fields', () => {
    const client = safeReplySources(MIXED);
    assert.deepEqual(client, withTitles(PUBLIC_MIXED));
    const projected = safeReplySources([{id: 'E10', kind: 'knowledge-base', url: null, title: 'secret.pdf'}]);
    assert.deepEqual(projected, [{id: 'E10', kind: 'knowledge-base', url: null}]);
    let state = createAnswerState(1);
    state = applyAnswerEvent(state, {type: 'delta', text: '[E2](https://evil.example/draft)'}, 2);
    assert.deepEqual(state.sources, []);
    state = applyAnswerEvent(
      state,
      {
        type: 'result',
        text: 'Final [E2].',
        sources: client,
        turn: {
          conversationId: 'conv_example',
          turnId: 'turn_example',
          attemptId: 'attempt_example',
          feedbackAvailable: false,
          supportAvailable: false,
        },
      },
      3,
    );
    assert.equal(state.text, 'Final [E2].');
    assert.equal(state.sources[1].kind, 'knowledge-base');
    assert.equal(state.sources[0].url, GUIDE);
    assert.equal(state.sources[4].url, GUIDE);
    const content = answerContent(state);
    assert.equal(content.some((part) => part.type === 'source'), false);
    const part = content.find((item) => item.name === 'wiki-agent-sources');
    assert.equal(part.data.sources[0].title, undefined);
    assert.equal(part.data.sources[1].title, undefined);
    assert.equal(part.data.sources[0].id, 'E1');
    assert.equal(part.data.sources[4].id, 'E8');
    assert.deepEqual(part.data.sources[1], {id: 'E2', kind: 'knowledge-base', url: null});
    const mock = answerContent({
      text: 'Hi',
      sources: [{title: 'Getting Started', url: 'https://wiki.seeedstudio.com/xiao/'}],
    });
    assert.deepEqual(mock.find((item) => item.name === 'wiki-agent-sources').data.sources, [
      {url: 'https://wiki.seeedstudio.com/xiao/', title: 'Getting Started'},
    ]);
  });

  it('drops internal source fields before the parsed result leaves the stream', () => {
    const parser = new NdjsonStreamParser();
    const pushed = parser.push(`${JSON.stringify(resultEvent(MIXED))}\n`);
    const done = parser.end();
    assert.equal(done.failure, null);
    const sources = pushed.events.find((event) => event.type === 'result').result.reply.sources;
    assert.deepEqual(sources, withTitles(PUBLIC_MIXED));
    assert.equal(JSON.stringify(pushed.events).includes('secret.pdf'), false);
    assert.equal(JSON.stringify(pushed.events).includes('needId'), false);
  });

  it('stores and exports evidence ids without internal knowledge-base names', () => {
    const storage = memoryStorage();
    const created = ensureConversation('agent', storage);
    const content = answerContent({
      text: 'Use the guide.',
      sources: safeReplySources(MIXED),
    });
    const saved = upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'agent',
      storage,
      item: {
        parentId: null,
        message: {
          id: 'a1',
          role: 'assistant',
          createdAt: new Date('2026-12-01T02:00:00.000Z'),
          status: {type: 'complete', reason: 'stop'},
          content,
        },
      },
    });
    assert.equal(saved.ok, true);
    const raw = JSON.stringify(readConversation(storage));
    assert.equal(raw.includes('secret.pdf'), false);
    assert.equal(raw.includes('Technical Support FAQ'), false);
    assert.equal(raw.includes('needId'), false);
    assert.equal(raw.includes('javascript'), false);
    const stored = readConversation(storage).record.messages[0].message.content.find((part) => part.name === 'wiki-agent-sources');
    assert.equal(stored.data.sources[0].id, 'E1');
    assert.equal(stored.data.sources[1].kind, 'knowledge-base');
    assert.equal(stored.data.sources.filter((source) => source.id === 'E1').length, 1);
    const exported = buildDebugExport({
      apiMode: 'agent',
      now: new Date('2026-12-01T02:11:00.000Z'),
      storage,
      live: {
        conversationId: created.record.conversationId,
        apiMode: 'agent',
        upstream: 'real',
        repository: {
          messages: [
            {message: {id: 'u1', role: 'user', content: [{type: 'text', text: 'Question'}]}},
            {message: {id: 'a1', role: 'assistant', content}},
          ],
        },
      },
    });
    assert.equal(exported.turns[0].sources[0].id, 'E1');
    assert.equal(exported.turns[0].sources[0].title, null);
    assert.deepEqual(exported.turns[0].sources[1], {id: 'E2', kind: 'knowledge-base', url: null});
    assert.equal(JSON.stringify(exported.turns[0].sources).includes('页面标题'), false);
  });

  it('answers the three local source prompts with only the public citation cards', () => {
    const mock = createAgentMock();
    const session = mock.createSession('vis_cccccccccccccccccccccccccccccccc');
    const publish = (events) => {
      const stream = createPublicEventStream();
      return events.map((event) => stream(event)).filter(Boolean);
    };
    const ask = (turnId, message) => {
      const opened = mock.openChat({
        visitorId: 'vis_cccccccccccccccccccccccccccccccc',
        token: session.token,
        conversationId: session.conversationId,
        turnId,
        message,
      });
      const events = publish(opened.events);
      opened.finish();
      const result = events.find((event) => event.type === 'result').result;
      assert.equal(JSON.stringify(events).includes(session.token), false);
      return result.reply;
    };
    const wiki = ask('turn_sources_wiki', 'simulate-sources-wiki');
    assert.equal(wiki.text.includes('[E1](<https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/>)'), true);
    assert.deepEqual(wiki.sources, [
      {id: 'E1', url: 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/'},
      {id: 'E2', url: 'https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/'},
    ]);
    assert.equal(JSON.stringify(wiki).includes('hidden.pdf'), false);
    const knowledge = ask('turn_sources_knowledge', 'simulate-sources-knowledge');
    assert.equal(knowledge.text, 'The support note is [E1]. The parts list is [E2].');
    assert.deepEqual(knowledge.sources, [
      {id: 'E1', kind: 'knowledge-base', url: null},
      {id: 'E2', kind: 'knowledge-base', url: null},
    ]);
    assert.equal(JSON.stringify(knowledge).includes('secret-faq.pdf'), false);
    assert.equal(JSON.stringify(knowledge).includes('Should-Not-Appear'), false);
    const mixed = ask('turn_sources_mixed', 'simulate-sources-mixed');
    assert.equal(mixed.text.includes('The support note is [E2].'), true);
    assert.deepEqual(mixed.sources, [
      {id: 'E1', url: 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/'},
      {id: 'E2', kind: 'knowledge-base', url: null},
      {id: 'E3', url: 'https://www.seeedstudio.com/XIAO-ESP32S3-p-5627.html'},
    ]);
    assert.equal(JSON.stringify(mixed).includes('bazaar-internal.csv'), false);
    assert.equal(JSON.stringify(mixed).includes('dropped.pdf'), false);
  });
});

describe('legacy knowledge-base citations', {concurrency: false}, () => {
  const LEGACY = 'Agent knowledge · legacy';
  const WIKI = 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/';

  function published(text, sources) {
    const event = resultEvent(sources);
    event.result.reply.text = text;
    return publicAgentEvent(event);
  }

  it('keeps a legacy source with no public link and drops its private fields', () => {
    const event = published('The note is [E1].', [
      {
        id: 'E1',
        title: 'Agent knowledge · legacy',
        source: LEGACY,
        url: null,
        needId: 'n1',
        provenance: {path: '/srv/private/legacy.pdf', url: 'https://secret.internal/legacy.pdf'},
      },
    ]);
    assert.equal(event.result.reply.text, 'The note is [E1].');
    assert.deepEqual(event.result.reply.sources, [{id: 'E1', kind: 'knowledge-base', url: null}]);
    const encoded = JSON.stringify(event);
    for (const secret of [LEGACY, 'needId', 'n1', '/srv/private', 'secret.internal', 'legacy.pdf']) {
      assert.equal(encoded.includes(secret), false, secret);
    }
  });

  it('keeps E1, E2 and the consecutive E11 citation', () => {
    const event = published('See [E1], [E2][E11].', [
      {id: 'E1', source: LEGACY, url: null, title: 'first-title', needId: 'n1'},
      {id: 'E2', source: LEGACY, url: null, title: 'second-title', needId: 'n2'},
      {id: 'E11', source: LEGACY, url: null, title: 'eleventh-title', needId: 'n11', provenance: {path: 'D:\\secret\\legacy'}},
    ]);
    assert.equal(event.result.reply.text, 'See [E1], [E2][E11].');
    assert.deepEqual(event.result.reply.sources, [
      {id: 'E1', kind: 'knowledge-base', url: null},
      {id: 'E2', kind: 'knowledge-base', url: null},
      {id: 'E11', kind: 'knowledge-base', url: null},
    ]);
    const encoded = JSON.stringify(event);
    for (const secret of ['first-title', 'second-title', 'eleventh-title', 'n11', 'secret\\\\legacy', LEGACY]) {
      assert.equal(encoded.includes(secret), false, secret);
    }
  });

  it('keeps a wiki link beside a legacy source', () => {
    const event = published('Read [E1] and [E2].', [
      {
        id: 'E1',
        title: 'XIAO guide',
        url: WIKI,
        needId: 'n-wiki',
        provenance: {path: '/srv/private/wiki.md'},
      },
      {id: 'E2', source: LEGACY, url: null, title: 'legacy-title', needId: 'n2'},
    ]);
    assert.deepEqual(event.result.reply.sources, [
      {id: 'E1', url: WIKI},
      {id: 'E2', kind: 'knowledge-base', url: null},
    ]);
    const encoded = JSON.stringify(event);
    for (const secret of ['XIAO guide', 'legacy-title', 'n-wiki', '/srv/private', LEGACY]) {
      assert.equal(encoded.includes(secret), false, secret);
    }
  });

  it('still accepts the original four knowledge-base sources', () => {
    const names = ['Technical Support FAQ', 'Bill of materials', 'Jetson workbook', 'Bazaar catalog'];
    const event = published('Use the notes.', names.map((source, index) => ({
      id: `E${index + 1}`,
      title: `secret-${source}`,
      source,
      url: null,
      needId: `n${index}`,
      provenance: {path: `/srv/private/${index}.pdf`},
    })));
    assert.deepEqual(event.result.reply.sources, names.map((_, index) => ({
      id: `E${index + 1}`,
      kind: 'knowledge-base',
      url: null,
    })));
    const encoded = JSON.stringify(event);
    for (const source of names) {
      assert.equal(encoded.includes(source), false, source);
      assert.equal(encoded.includes(`secret-${source}`), false, source);
    }
    assert.equal(encoded.includes('/srv/private'), false);
  });

  it('rejects Agent knowledge and any other unknown source', () => {
    const event = published('Nothing public.', [
      {id: 'E1', source: 'Agent knowledge', url: null, title: 'plain-agent', needId: 'n1'},
      {id: 'E2', source: 'Other unknown', url: null, title: '/opt/secret/other', needId: 'n2'},
    ]);
    assert.equal(event.result.reply.text, 'Nothing public.');
    assert.deepEqual(event.result.reply.sources, []);
    const encoded = JSON.stringify(event.result.reply.sources);
    assert.equal(encoded.includes('Agent knowledge'), false);
    assert.equal(encoded.includes('plain-agent'), false);
    assert.equal(encoded.includes('/opt/secret'), false);
  });
});
