import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {NdjsonStreamParser} from '../../../src/components/WikiAI/api/ndjson.mjs';
import {buildDebugExport} from '../../../src/components/WikiAI/api/debugExport.mjs';
import {copyableAnswerText} from '../../../src/components/WikiAI/api/messageActions.mjs';
import {groupSources} from '../../../src/components/WikiAI/api/sourceLabel.mjs';
import {answerContent, applyAnswerEvent, createAnswerState, safeReplySources, safeSources} from '../../../src/components/WikiAI/api/snapshot.mjs';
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

const PRODUCT = 'https://www.seeedstudio.com/XIAO-ESP32S3-p-5627.html';
const PRODUCT_C3 = 'https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C3-p-5431.html';

describe('public source titles', {concurrency: false}, () => {
  it('projects a bazaar product title only when every public check passes', () => {
    const longTitle = 'X'.repeat(160);
    const event = publicAgentEvent(resultEvent([
      {
        id: 'E1',
        source: 'Bazaar catalog',
        url: PRODUCT,
        title: 'Seeed Studio XIAO ESP32S3',
        needId: 'n1',
        filename: 'secret.csv',
        provenance: {path: '/srv/private/catalog.csv'},
      },
      {id: 'E2', source: 'Bazaar catalog', url: PRODUCT_C3, title: longTitle},
      {id: 'E3', source: 'Bazaar catalog', url: 'https://www.seeedstudio.com/Too-Long-Name-p-9.html', title: 'Y'.repeat(161)},
      {id: 'E4', source: 'Bazaar catalog', url: 'https://www.seeedstudio.com/SKU-Only-p-2.html', title: '102010388'},
      {id: 'E5', source: 'Bazaar catalog', url: 'https://www.seeedstudio.com/Marked-Title-p-3.html', title: '<b>Kit</b>'},
      {id: 'E6', source: 'Bazaar catalog', url: 'https://www.seeedstudio.com/Url-Title-p-4.html', title: 'https://secret.internal/x'},
      {id: 'E7', source: 'Bazaar catalog', url: 'https://www.seeedstudio.com/Mail-Title-p-5.html', title: 'buyer@example.com'},
      {id: 'E8', source: 'Bazaar catalog', url: 'https://www.seeedstudio.com/Path-Title-p-6.html', title: 'C:\\secret\\file'},
      {id: 'E9', source: 'Bazaar catalog', url: 'https://www.seeedstudio.com/File-Title-p-7.html', title: 'notes.pdf'},
      {id: 'E10', source: 'Bazaar catalog', url: 'https://www.seeedstudio.com/Line-Title-p-8.html', title: 'Line\nbreak'},
      {id: 'E11', source: 'Bazaar catalog ', url: 'https://www.seeedstudio.com/Wrong-Source-p-10.html', title: 'Should Stay Hidden'},
      {id: 'E12', source: 'Bazaar catalog', url: 'http://www.seeedstudio.com/Http-Product-p-11.html', title: 'HTTP Product'},
      {id: 'E13', source: 'Bazaar catalog', url: 'https://wiki.seeedstudio.com/Not-A-Product/', title: 'Wiki Product'},
      {id: 'E14', source: 'Bazaar catalog', url: 'https://www.seeedstudio.com.evil.com/XIAO-p-1.html', title: 'Evil Host'},
      {id: 'E15', source: 'Bazaar catalog', url: 'https://www.seeedstudio.com:8443/Port-Product-p-12.html', title: 'Port Product'},
      {id: 'E16', source: 'Bazaar catalog', url: 'https://seeedstudio.com/Query-Product-p-13.html?ref=wiki', title: 'Query Product'},
      {id: 'E17', source: 'Bazaar catalog', url: 'https://www.seeedstudio.com/With-SKU-p-14.html', title: 'XIAO 102010388'},
      {id: 'E18', source: 'Bazaar catalog', url: null, title: 'Nice Catalog Name', needId: 'n18'},
      {id: 'E19', source: 'Agent knowledge', url: null, title: 'plain-agent', needId: 'n19'},
      {id: 'E20', source: 'Bazaar catalog', url: 'https://www.seeedstudio.com/Control-Title-p-15.html', title: 'Bad\u0007title'},
    ]));
    assert.deepEqual(event.result.reply.sources, [
      {id: 'E1', url: PRODUCT, publicTitle: 'Seeed Studio XIAO ESP32S3'},
      {id: 'E2', url: PRODUCT_C3, publicTitle: longTitle},
      {id: 'E3', url: 'https://www.seeedstudio.com/Too-Long-Name-p-9.html'},
      {id: 'E4', url: 'https://www.seeedstudio.com/SKU-Only-p-2.html'},
      {id: 'E5', url: 'https://www.seeedstudio.com/Marked-Title-p-3.html'},
      {id: 'E6', url: 'https://www.seeedstudio.com/Url-Title-p-4.html'},
      {id: 'E7', url: 'https://www.seeedstudio.com/Mail-Title-p-5.html'},
      {id: 'E8', url: 'https://www.seeedstudio.com/Path-Title-p-6.html'},
      {id: 'E9', url: 'https://www.seeedstudio.com/File-Title-p-7.html'},
      {id: 'E10', url: 'https://www.seeedstudio.com/Line-Title-p-8.html'},
      {id: 'E11', url: 'https://www.seeedstudio.com/Wrong-Source-p-10.html'},
      {id: 'E12', url: 'http://www.seeedstudio.com/Http-Product-p-11.html'},
      {id: 'E13', url: 'https://wiki.seeedstudio.com/Not-A-Product/'},
      {id: 'E14', url: 'https://www.seeedstudio.com.evil.com/XIAO-p-1.html'},
      {id: 'E15', url: 'https://www.seeedstudio.com:8443/Port-Product-p-12.html'},
      {id: 'E16', url: 'https://seeedstudio.com/Query-Product-p-13.html?ref=wiki', publicTitle: 'Query Product'},
      {id: 'E17', url: 'https://www.seeedstudio.com/With-SKU-p-14.html', publicTitle: 'XIAO 102010388'},
      {id: 'E18', kind: 'knowledge-base', url: null},
      {id: 'E20', url: 'https://www.seeedstudio.com/Control-Title-p-15.html'},
    ]);
    const encoded = JSON.stringify(event);
    for (const secret of [
      'needId',
      'filename',
      'secret.csv',
      'Bazaar catalog',
      'Should Stay Hidden',
      'Nice Catalog Name',
      'buyer@example.com',
      'notes.pdf',
      'secret.internal',
      '<b>',
      'Agent knowledge',
      'plain-agent',
      'HTTP Product',
      'Wiki Product',
      'Evil Host',
      'Port Product',
      'Bad',
    ]) {
      assert.equal(encoded.includes(secret), false, secret);
    }
  });

  it('keeps a projected publicTitle through parsing, storage, and restore without reviving raw titles', () => {
    const upstream = {
      id: 'E7',
      source: 'Bazaar catalog',
      url: PRODUCT,
      title: 'Seeed Studio XIAO ESP32S3',
      needId: 'n7',
      filename: 'secret.csv',
      provenance: {path: '/srv/private/secret.csv'},
    };
    const bare = safeReplySources([upstream]);
    assert.equal(bare[0].publicTitle, undefined);
    assert.equal(JSON.stringify(bare).includes('Seeed Studio XIAO ESP32S3'), false);
    const projected = safeReplySources([{id: 'E7', url: PRODUCT, publicTitle: 'Seeed Studio XIAO ESP32S3', title: 'ignored.pdf'}]);
    assert.equal(projected[0].publicTitle, 'Seeed Studio XIAO ESP32S3');
    assert.equal(JSON.stringify(projected).includes('ignored.pdf'), false);
    const restored = safeSources(projected);
    assert.equal(restored[0].publicTitle, 'Seeed Studio XIAO ESP32S3');
    const content = answerContent({text: `See [E7](<${PRODUCT}>).`, sources: restored});
    const part = content.find((item) => item.name === 'wiki-agent-sources');
    assert.deepEqual(part.data.sources[0], {id: 'E7', url: PRODUCT, publicTitle: 'Seeed Studio XIAO ESP32S3'});
    const dropped = safeReplySources([
      {id: 'E1', url: GUIDE, publicTitle: 'Fake title', title: '页面标题'},
      {id: 'E2', kind: 'knowledge-base', url: null, source: 'Technical Support FAQ', publicTitle: 'Secret title'},
    ]);
    assert.equal(dropped[0].publicTitle, undefined);
    assert.deepEqual(dropped[1], {id: 'E2', kind: 'knowledge-base', url: null});
    assert.equal(JSON.stringify(dropped).includes('Fake title'), false);
    assert.equal(JSON.stringify(dropped).includes('Secret title'), false);
    const parser = new NdjsonStreamParser();
    const gatewayEvent = publicAgentEvent(resultEvent([upstream]));
    const pushed = parser.push(`${JSON.stringify(gatewayEvent)}\n`);
    const done = parser.end();
    assert.equal(done.failure, null);
    const parsed = pushed.events.find((item) => item.type === 'result').result.reply.sources;
    assert.deepEqual(parsed, [{id: 'E7', url: PRODUCT, title: PRODUCT, publicTitle: 'Seeed Studio XIAO ESP32S3'}]);
    const storage = memoryStorage();
    const created = ensureConversation('agent', storage);
    const saved = upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'agent',
      storage,
      item: {
        parentId: null,
        message: {
          id: 'a-title',
          role: 'assistant',
          createdAt: new Date('2026-12-07T02:00:00.000Z'),
          status: {type: 'complete', reason: 'stop'},
          content,
        },
      },
    });
    assert.equal(saved.ok, true);
    const record = readConversation(storage);
    const stored = record.record.messages[0].message.content.find((item) => item.name === 'wiki-agent-sources');
    assert.equal(stored.data.sources[0].publicTitle, 'Seeed Studio XIAO ESP32S3');
    assert.equal(stored.data.sources[0].url, PRODUCT);
    const raw = JSON.stringify(record);
    for (const secret of ['needId', 'filename', 'secret.csv', 'Bazaar catalog', 'ignored.pdf', '页面标题']) {
      assert.equal(raw.includes(secret), false, secret);
    }
    const exported = buildDebugExport({
      apiMode: 'agent',
      now: new Date('2026-12-07T02:11:00.000Z'),
      storage,
      live: {
        conversationId: created.record.conversationId,
        apiMode: 'agent',
        upstream: 'mock',
        repository: {messages: [{message: {id: 'a-title', role: 'assistant', content}}]},
      },
    });
    assert.equal(exported.turns[0].sources[0].publicTitle, 'Seeed Studio XIAO ESP32S3');
    assert.equal(exported.turns[0].sources[0].title, null);
  });

  it('serves simulate-sources-many with merged pages, one trusted title, and copyable prose', () => {
    const mock = createAgentMock();
    const session = mock.createSession('vis_cccccccccccccccccccccccccccccccc');
    const opened = mock.openChat({
      visitorId: 'vis_cccccccccccccccccccccccccccccccc',
      token: session.token,
      conversationId: session.conversationId,
      turnId: 'turn_sources_many',
      message: 'simulate-sources-many',
    });
    const stream = createPublicEventStream();
    const events = opened.events.map((event) => stream(event)).filter(Boolean);
    opened.finish();
    const reply = events.find((event) => event.type === 'result').result.reply;
    assert.equal(reply.sources.length, 20);
    assert.equal(reply.sources.filter((source) => source.publicTitle).length, 1);
    assert.equal(reply.sources.find((source) => source.id === 'E10').publicTitle, 'Seeed Studio XIAO ESP32S3');
    for (const id of ['E11', 'E12', 'E13', 'E14', 'E15', 'E16']) {
      assert.equal(reply.sources.find((source) => source.id === id).publicTitle, undefined);
    }
    assert.equal(reply.text.includes('[E1](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>)'), true);
    assert.equal(reply.text.includes('```text'), true);
    const encoded = JSON.stringify(reply);
    for (const secret of ['102010388', 'buyer@example.com', 'internal-notes.pdf', 'secret-faq.pdf', 'legacy-note.pdf', 'catalog-internal.csv', 'Agent knowledge', 'needId']) {
      assert.equal(encoded.includes(secret), false, secret);
    }
    const groups = groupSources(reply.sources);
    assert.equal(groups.length, 14);
    const grove = groups.find((group) => group.sources.some((source) => source.id === 'E1'));
    assert.deepEqual(grove.sources.map((source) => source.id), ['E1', 'E2', 'E3', 'E4', 'E19']);
    assert.equal(grove.pageUrl.includes('#'), false);
    assert.equal(grove.sources.find((source) => source.id === 'E2').url.includes('#start-the-arduino-ide'), true);
    assert.equal(groups.find((group) => group.sources.some((source) => source.id === 'E5')).sources.length, 1);
    assert.equal(groups.find((group) => group.sources.some((source) => source.id === 'E9')).pageUrl.startsWith('http://'), true);
    const knowledge = groups.find((group) => group.kind === 'knowledge-base');
    assert.deepEqual(knowledge.sources.map((source) => source.id), ['E14', 'E15', 'E16']);
    const copied = copyableAnswerText({
      role: 'assistant',
      content: [
        {type: 'text', text: reply.text},
        {type: 'data', name: 'wiki-agent-sources', data: {sources: reply.sources}},
      ],
    });
    assert.match(copied, /推荐使用 \*\*Grove Beginner Kit\*\*。/);
    assert.match(copied, /详细操作请参考 \[入门教程\]\(https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\/\)。/);
    assert.match(copied, /未知编号 \[E99\]\(<https:\/\/wiki\.seeedstudio\.com\/Not-A-Source\/>\)/);
    assert.match(copied, /行内代码：`\[E1\]\(<https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\/>\)`/);
    assert.match(copied, /```text\n\[E14\]\n\[E1\]\(<https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\/>\)\n```/);
    assert.match(copied, /\| --- \| --- \|/);
    assert.equal(copied.includes('[E14][E15][E16]'), false);
    assert.equal(copied.includes('Seeed Studio XIAO ESP32S3'), false);
    assert.equal(copied.trimEnd().endsWith('```'), true);
    assert.equal(reply.text.includes('[E14][E15][E16]'), true);
  });
});
