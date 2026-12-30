import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {describe, it} from 'node:test';

await register(new URL('./jsx-loader.mjs', import.meta.url), import.meta.url);

const React = (await import('react')).default;
const {renderToStaticMarkup} = await import('react-dom/server');
const ReactMarkdown = (await import('react-markdown')).default;
const remarkGfm = (await import('remark-gfm')).default;
const {copyableAnswerText} = await import('../../../src/components/WikiAI/api/messageActions.mjs');
const {
  citationIndex,
  confirmedKnowledgeCitation,
  confirmedPublicCitation,
  groupBlockCitations,
  readableChapterName,
  siteCapsuleLabel,
} = await import('../../../src/components/WikiAI/api/citationIndex.mjs');
const {markdownUrl, sanitizeChatMarkdown} = await import('../../../src/components/WikiAI/api/linkify.mjs');
const {applyAnswerEvent, createAnswerState} = await import('../../../src/components/WikiAI/api/snapshot.mjs');
const {LOCALES, translate} = await import('../../../src/components/WikiAI/i18n.mjs');
const {createCitationRuntime} = await import('../../../src/components/WikiAI/providers/AssistantUI/citationPills.mjs');
const {CiteBlocksContext, CitePills} = await import('../../../src/components/WikiAI/providers/AssistantUI/citeView.jsx');
const {ChatLink} = await import('../../../src/components/WikiAI/providers/AssistantUI/linkView.jsx');

const WIKI = 'https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/';
const WIKI_START = `${WIKI}#start-the-arduino-ide`;
const WIKI_FAQ = `${WIKI}#faq`;
const GUIDE = 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/';
const PRODUCT = 'https://www.seeedstudio.com/XIAO-ESP32S3-p-5627.html';
const GITHUB = 'https://github.com/Seeed-Studio/wiki-documents';
const FILES = 'https://files.seeedstudio.com/wiki/XIAO-ESP32S3-Datasheet.pdf';

function renderCited(source, sources) {
  const runtime = createCitationRuntime(sources);
  return renderToStaticMarkup(
    React.createElement(
      CiteBlocksContext.Provider,
      {value: runtime},
      React.createElement(ReactMarkdown, {
        children: sanitizeChatMarkdown(source),
        remarkPlugins: [remarkGfm, runtime.plugin],
        urlTransform: markdownUrl,
        components: {a: ChatLink, 'cite-pills': CitePills},
      }),
    ),
  );
}

describe('citation confirmation and site labels', () => {
  it('confirms only matching evidence ids and safe urls', () => {
    const byId = citationIndex([
      {id: 'E1', url: WIKI},
      {id: 'E2', kind: 'knowledge-base', url: null},
      {id: 'E3', url: PRODUCT, publicTitle: 'Seeed Studio XIAO ESP32S3'},
    ]);
    assert.equal(confirmedPublicCitation('E1', WIKI, byId).url, WIKI);
    assert.equal(confirmedPublicCitation('E1', GUIDE, byId), null);
    assert.equal(confirmedPublicCitation('E9', WIKI, byId), null);
    assert.equal(confirmedKnowledgeCitation('E2', byId).kind, 'knowledge-base');
    assert.equal(confirmedKnowledgeCitation('E1', byId), null);
    assert.equal(siteCapsuleLabel(WIKI), 'Seeed Wiki');
    assert.equal(siteCapsuleLabel(PRODUCT), 'Seeed Studio');
    assert.equal(siteCapsuleLabel('https://seeedstudio.com/example-p-1.html'), 'Seeed Studio');
    assert.equal(siteCapsuleLabel(FILES), 'Seeed Files');
    assert.equal(siteCapsuleLabel(GITHUB), 'GitHub');
    assert.equal(siteCapsuleLabel('https://docs.espressif.com/projects/esp-idf/en/latest/'), 'Espressif');
    assert.equal(siteCapsuleLabel('https://wiki.seeedstudio.com.evil.example/x'), 'wiki.seeedstudio.com.evil.example');
    assert.equal(siteCapsuleLabel('https://notgithub.com/Seeed-Studio'), 'notgithub.com');
    assert.equal(readableChapterName(WIKI_START), 'start the arduino ide');
    assert.equal(readableChapterName(WIKI), '');
  });

  it('groups one block by hostname and keeps chapter urls', () => {
    const pills = groupBlockCitations([
      {kind: 'public', source: {id: 'E1', url: WIKI}},
      {kind: 'public', source: {id: 'E2', url: WIKI_START}},
      {kind: 'public', source: {id: 'E3', url: GUIDE}},
      {kind: 'public', source: {id: 'E4', url: PRODUCT, publicTitle: 'Seeed Studio XIAO ESP32S3'}},
      {kind: 'knowledge-base', source: {id: 'E5', kind: 'knowledge-base', url: null}},
      {kind: 'knowledge-base', source: {id: 'E6', kind: 'knowledge-base', url: null}},
      {kind: 'public', source: {id: 'E1', url: WIKI}},
    ]);
    assert.deepEqual(
      pills.map((pill) => pill.label || pill.kind),
      ['Seeed Wiki', 'Seeed Studio', 'knowledge-base'],
    );
    assert.equal(pills[0].documents.length, 2);
    assert.deepEqual(
      pills[0].documents[0].links.map((link) => link.url),
      [WIKI, WIKI_START],
    );
    assert.equal(pills[1].documents[0].title, 'Seeed Studio XIAO ESP32S3');
    assert.equal(pills[2].sources.length, 2);
  });
});

describe('end-of-block citation pills', () => {
  const sources = [
    {id: 'E1', url: WIKI},
    {id: 'E2', url: WIKI_START},
    {id: 'E3', url: GUIDE},
    {id: 'E4', url: PRODUCT, publicTitle: 'Seeed Studio XIAO ESP32S3'},
    {id: 'E5', kind: 'knowledge-base', url: null},
    {id: 'E6', url: GITHUB},
    {id: 'E7', url: WIKI_FAQ},
  ];

  it('moves confirmed citations to the paragraph end and keeps prose punctuation', () => {
    const html = renderCited(
      `This product supports Wi-Fi [E1](<${WIKI}>) and Bluetooth [E4](<${PRODUCT}>).`,
      sources,
    );
    assert.match(html, /This product supports Wi-Fi and Bluetooth\./);
    assert.match(html, />Seeed Wiki</);
    assert.match(html, />Seeed Studio</);
    assert.equal(html.includes('>E1<'), false);
    assert.equal((html.match(/class="citePill"/g) || []).length, 2);
  });

  it('keeps list, table, heading, and repeated sources inside their own blocks', () => {
    const html = renderCited(
      [
        `Intro [E1](<${WIKI}>).`,
        '',
        `- item [E3](<${GUIDE}>)`,
        `- other [E4](<${PRODUCT}>)`,
        '',
        '| Board | Note |',
        '| --- | --- |',
        `| ESP32 | [E1](<${WIKI}>) |`,
        '',
        `## Pin map [E6](<${GITHUB}>)`,
        '',
        `Again [E1](<${WIKI}>) and [E2](<${WIKI_START}>) and [E7](<${WIKI_FAQ}>).`,
      ].join('\n'),
      sources,
    );
    assert.match(html, /<li>item<span class="citePills">/);
    assert.match(html, /<li>other<span class="citePills">/);
    assert.match(html, /<td><span class="citePills">|<td>[\s\S]*citePills/);
    assert.match(html, /<h2>Pin map<span class="citePills">/);
    assert.match(html, />GitHub</);
    assert.equal((html.match(/>Seeed Wiki</g) || []).length >= 3, true);
    assert.equal(html.includes('+'), false);
  });

  it('does not rewrite code, unknown ids, mismatched urls, or ordinary links', () => {
    const html = renderCited(
      [
        `Unknown [E99](<${WIKI}>) stays.`,
        `Wrong [E1](<${GUIDE}>).`,
        `See the [getting started guide](${WIKI}).`,
        'Inline `[E1](<' + WIKI + '>)` stays.',
        '',
        '```md',
        `[E1](<${WIKI}>)`,
        '[E5]',
        '```',
      ].join('\n'),
      sources,
    );
    assert.match(html, />E99</);
    assert.match(html, /href="https:\/\/wiki\.seeedstudio\.com\/xiao_esp32s3_getting_started\/"/);
    assert.match(html, />getting started guide</);
    assert.match(html, /<code>\[E1\]\(&lt;https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\/&gt;\)<\/code>/);
    assert.match(html, /\[E1\]\(&lt;https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\/&gt;\)/);
    assert.match(html, /\[E5\]/);
    assert.equal(html.includes('citePill'), false);
  });

  it('renders a knowledge pill without a link and leaves unmatched knowledge markers visible', () => {
    const html = renderCited('The support note is [E5]. Bare [E8] stays.', sources);
    assert.match(html, /The support note is\./);
    assert.match(html, /Seeed Knowledge Base/);
    assert.match(html, /title="Seeed Knowledge Base — No public link"/);
    assert.match(html, /\[E8\]/);
    assert.equal(html.includes('<a'), false);
    assert.equal(html.includes('secret'), false);
  });

  it('does not invent pills for sources that never appear as confirmed citations', () => {
    const html = renderCited('No citation markers in this answer.', sources);
    assert.equal(html.includes('citePill'), false);
    assert.equal(html.includes('Seeed Wiki'), false);
    assert.equal(html.includes('Seeed Knowledge Base'), false);
    const empty = renderCited('Plain answer without sources.', []);
    assert.equal(empty.includes('citePill'), false);
    const panel = readFileSync(new URL('../../../src/components/WikiAI/providers/AssistantUI/index.jsx', import.meta.url), 'utf8');
    assert.match(panel, /function AgentSources\(\) \{\s*return null;/);
    const snapshot = readFileSync(new URL('../../../src/components/WikiAI/api/snapshot.mjs', import.meta.url), 'utf8');
    assert.match(snapshot, /wiki-agent-sources/);
  });

  it('does not confirm citations before sources arrive and isolates answers', () => {
    const pending = renderCited(`See [E1](<${WIKI}>).`, []);
    assert.match(pending, />E1</);
    assert.equal(pending.includes('citePill'), false);
    const first = createCitationRuntime([{id: 'E1', url: WIKI}]);
    const second = createCitationRuntime([{id: 'E1', url: GUIDE}]);
    assert.equal(confirmedPublicCitation('E1', WIKI, first.byId).url, WIKI);
    assert.equal(confirmedPublicCitation('E1', WIKI, second.byId), null);
    const copied = copyableAnswerText({
      role: 'assistant',
      content: [
        {type: 'text', text: `Keep **Grove** [E1](<${WIKI}>) and [guide](${GUIDE}).`},
        {type: 'data', name: 'wiki-agent-sources', data: {sources: [{id: 'E1', url: WIKI}]}},
      ],
    });
    assert.equal(copied, `Keep **Grove** and [guide](${GUIDE}).`);
  });

  it('clears sources on answer reset and keeps five locale labels', () => {
    let state = createAnswerState(1);
    state = applyAnswerEvent(state, {type: 'delta', text: 'Draft [E1]'}, 2);
    state = applyAnswerEvent(state, {type: 'sources', sources: [{id: 'E1', url: WIKI}]}, 3);
    assert.equal(state.sources.length, 1);
    state = applyAnswerEvent(state, {type: 'reset'}, 4);
    assert.equal(state.text, '');
    assert.deepEqual(state.sources, []);
    for (const locale of LOCALES) {
      assert.notEqual(translate(locale, 'cite.openSource'), 'cite.openSource');
      assert.notEqual(translate(locale, 'cite.closePreview'), 'cite.closePreview');
      assert.notEqual(translate(locale, 'cite.previewLabel'), 'cite.previewLabel');
      assert.match(translate(locale, 'cite.pillLabel', {label: 'Seeed Wiki'}), /Seeed Wiki/);
      assert.match(translate(locale, 'sources.section', {n: 2}), /2/);
    }
    const css = readFileSync(new URL('../../../src/components/WikiAI/styles.module.css', import.meta.url), 'utf8');
    assert.match(css, /\.citePill\s*\{/);
    assert.match(css, /html\[data-theme='dark'\]\) \.citePill/);
    const markdown = readFileSync(
      new URL('../../../src/components/WikiAI/providers/AssistantUI/markdown.jsx', import.meta.url),
      'utf8',
    );
    assert.equal(markdown.includes('dangerouslySetInnerHTML'), false);
    assert.match(markdown, /createCitationRuntime/);
  });
});
