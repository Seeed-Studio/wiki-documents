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
const {canHighlight, codeThemeName, resolvePrismLanguage} = await import('../../../src/components/WikiAI/api/codeHighlight.mjs');
const {
  evidenceMarker,
  markdownUrl,
  sanitizeChatMarkdown,
  trustedImageUrl,
} = await import('../../../src/components/WikiAI/api/linkify.mjs');
const {planDefaultMock} = await import('../../../src/components/WikiAI/api/mock.mjs');
const {RENDER_FIXTURE_TEXT} = await import('../../../src/components/WikiAI/api/fixtures.mjs');
const {compactSourceUrl, sourceCardLabel} = await import('../../../src/components/WikiAI/api/sourceLabel.mjs');
const {createWaitClock} = await import('../../../src/components/WikiAI/api/waitClock.mjs');
const {DICTIONARIES, LOCALES, dictionaryKeys, missingLocaleKeys, translate} = await import(
  '../../../src/components/WikiAI/i18n.mjs'
);
const {ensureConversation, readConversation, upsertStoredMessage} = await import(
  '../../../src/components/WikiAI/storage/conversation.mjs'
);
const {CodeHeader, CodeRenderBoundary, PlainCode, PrismBlock} = await import(
  '../../../src/components/WikiAI/providers/AssistantUI/codeView.jsx'
);
const {captureViewPosition, ImagePreview, MarkdownImage, markdownImageModel, restoreViewPosition} = await import(
  '../../../src/components/WikiAI/providers/AssistantUI/imageView.jsx'
);
const {ChatLink} = await import('../../../src/components/WikiAI/providers/AssistantUI/linkView.jsx');
const {knowledgeBaseIds, knowledgeCitePlugin} = await import(
  '../../../src/components/WikiAI/providers/AssistantUI/knowledgeCite.mjs'
);
const {readDocumentTheme} = await import('../../../src/components/WikiAI/themeMode.jsx');
const SourceCard = (await import('../../../src/components/WikiAI/components/SourceCard.jsx')).default;
const NewChatDialog = (await import('../../../src/components/WikiAI/components/NewChatDialog.jsx')).default;

const E2 = 'https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/';
const PINOUT = 'https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png';
const LONG_URL =
  'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/this/path/is/intentionally/long/so/the/source/card/must/truncate/it/';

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

function MarkdownCode({className, children}) {
  const text = String(children);
  const match = /language-([^\s]+)/.exec(className || '');
  if (!match && !text.includes('\n')) {
    return React.createElement('code', null, children);
  }
  return React.createElement(PrismBlock, {
    language: match ? match[1] : '',
    code: text.replace(/\n$/, ''),
    colorMode: 'light',
  });
}

function renderAnswer(source, knowledgeIds) {
  const remarkPlugins = [remarkGfm];
  if (knowledgeIds) {
    remarkPlugins.push(knowledgeCitePlugin(knowledgeIds, 'evidencePlain'));
  }
  return renderToStaticMarkup(
    React.createElement(ReactMarkdown, {
      children: sanitizeChatMarkdown(source),
      remarkPlugins,
      urlTransform: markdownUrl,
      components: {
        a: ChatLink,
        img: MarkdownImage,
        code: MarkdownCode,
      },
    }),
  );
}

describe('code blocks without the Docusaurus color provider', () => {
  it('does not call useColorMode and still highlights supported languages', () => {
    const files = [
      '../../../src/components/WikiAI/providers/AssistantUI/markdown.jsx',
      '../../../src/components/WikiAI/providers/AssistantUI/codeView.jsx',
      '../../../src/theme/Root.jsx',
    ];
    for (const file of files) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8');
      assert.equal(source.includes('useColorMode'), false, file);
      assert.equal(source.includes('eval('), false, file);
      assert.equal(source.includes('new Function'), false, file);
    }
    const html = renderToStaticMarkup(
      React.createElement(PrismBlock, {
        code: 'void setup() {\n  pinMode(D10, OUTPUT);\n}\n',
        language: 'arduino',
        colorMode: 'light',
      }),
    );
    assert.match(html, /pinMode/);
    assert.match(html, /#f6f8fa/i);
    assert.equal(html.includes('useColorMode'), false);
  });

  it('highlights the fixture languages and falls back for plain or unknown code', () => {
    const html = renderAnswer(RENDER_FIXTURE_TEXT);
    assert.match(html, /pinMode/);
    assert.match(html, /read_sensor/);
    assert.match(html, /mock blink check/);
    assert.match(html, /XIAO ESP32C3/);
    assert.match(html, /console/);
    assert.match(html, />log</);
    assert.match(html, /plain block without a language/);
    assert.match(html, /unsupported language/);
    assert.match(html, /digitalWrite/);
    assert.equal(resolvePrismLanguage('arduino'), 'cpp');
    assert.equal(resolvePrismLanguage('c++'), 'cpp');
    assert.equal(resolvePrismLanguage(''), '');
    assert.equal(resolvePrismLanguage('rust'), '');
    assert.equal(canHighlight('cpp', 'int x;', () => {
      throw new Error('highlighter failed');
    }), '');
    const plain = renderToStaticMarkup(React.createElement(PrismBlock, {code: 'fn main() {}', language: 'rust'}));
    assert.match(plain, /fn main/);
    assert.equal(plain.includes('#f6f8fa'), false);
    const boundary = new CodeRenderBoundary({code: 'int x = 1;', components: undefined});
    boundary.state = {failed: true};
    const fallback = renderToStaticMarkup(boundary.render());
    assert.match(fallback, /int x = 1/);
    assert.equal(fallback.includes('<script'), false);
    assert.deepEqual(CodeRenderBoundary.getDerivedStateFromError(new Error('highlight failed')), {failed: true});
    assert.equal(codeThemeName('dark'), 'dark');
    assert.equal(codeThemeName('light'), 'light');
  });

  it('renders an unclosed fence during streaming without executing it', () => {
    const marker = 'pinMode(D10, OUTPUT);';
    const partial = RENDER_FIXTURE_TEXT.slice(0, RENDER_FIXTURE_TEXT.indexOf(marker) + marker.length);
    assert.equal(partial.includes('```arduino'), true);
    assert.equal(partial.includes('```python'), false);
    const html = renderAnswer(partial);
    assert.match(html, /pinMode/);
    assert.equal(html.includes('read_sensor'), false);
    assert.equal(html.includes('<script'), false);
    const openFence = '```cpp\nvoid setup() {\n  pinMode(D10, OUTPUT);\nhttps://evil.example/a.png';
    const sanitized = sanitizeChatMarkdown(openFence);
    assert.match(sanitized, /https:\/\/evil\.example\/a\.png/);
    assert.equal(sanitized.includes('](https://evil.example/a.png)'), false);
    assert.match(renderAnswer(openFence), /pinMode/);
  });

  it('switches highlight colors with the wiki theme attribute', () => {
    const code = 'const board = "XIAO";\n';
    const light = renderToStaticMarkup(React.createElement(PrismBlock, {code, language: 'javascript', colorMode: 'light'}));
    const dark = renderToStaticMarkup(React.createElement(PrismBlock, {code, language: 'javascript', colorMode: 'dark'}));
    assert.match(light, /#f6f8fa/i);
    assert.match(dark, /#282a36/i);
    assert.equal(readDocumentTheme({getAttribute: (name) => (name === 'data-theme' ? 'dark' : null)}), 'dark');
    assert.equal(readDocumentTheme({getAttribute: () => 'light'}), 'light');
    assert.equal(readDocumentTheme(null), 'light');
    const header = renderToStaticMarkup(React.createElement(CodeHeader, {language: 'arduino', code}));
    assert.match(header, />Copy</);
    assert.match(header, />arduino</);
    const plainHeader = renderToStaticMarkup(React.createElement(CodeHeader, {language: '', code: 'plain'}));
    assert.match(plainHeader, />Code</);
    assert.equal(renderToStaticMarkup(React.createElement(PlainCode, {code: 'keep me'})).includes('keep me'), true);
  });
});

describe('controlled markdown images', () => {
  it('allows only https images on the confirmed Seeed hosts', () => {
    assert.equal(trustedImageUrl(PINOUT).startsWith('https://files.seeedstudio.com/'), true);
    assert.equal(
      trustedImageUrl('https://media-cdn.seeedstudio.com/media/catalog/product/a.jpg').startsWith('https://media-cdn.seeedstudio.com/'),
      true,
    );
    assert.equal(trustedImageUrl('https://FILES.SEEEDSTUDIO.COM/wiki/a.png').includes('files.seeedstudio.com'), true);
    for (const blocked of [
      'http://files.seeedstudio.com/wiki/a.png',
      'https://evil.example/pixel.png',
      'https://files.seeedstudio.com.evil.com/a.png',
      'https://notfiles.seeedstudio.com/a.png',
      'https://evil.com/files.seeedstudio.com/a.png',
      'https://user:pass@files.seeedstudio.com/a.png',
      'javascript:alert(1)',
      'data:image/png;base64,aaaa',
      'blob:https://files.seeedstudio.com/1111',
      'file:///C:/image.png',
      'https://files.seeedstudio.com:8443/a.png',
    ]) {
      assert.equal(trustedImageUrl(blocked), '', blocked);
    }
    const kept = '![Product pinout](https://files.seeedstudio.com/wiki/example/pinout.png)';
    assert.equal(sanitizeChatMarkdown(kept), kept);
    assert.equal(sanitizeChatMarkdown('![pin](<https://files.seeedstudio.com/wiki/a.png>)'), '![pin](<https://files.seeedstudio.com/wiki/a.png>)');
    assert.equal(sanitizeChatMarkdown('![track](https://evil.example/pixel.png)'), 'track');
    assert.equal(sanitizeChatMarkdown('![x](javascript:alert(1))'), 'x');
    assert.equal(sanitizeChatMarkdown('![x](http://files.seeedstudio.com/a.png)'), 'x');
    assert.equal(sanitizeChatMarkdown('<img src="https://files.seeedstudio.com/a.png" alt="pin">'), 'pin');
    assert.equal(sanitizeChatMarkdown('<script>alert(1)</script>![ok](https://files.seeedstudio.com/a.png)').includes('<script'), false);
  });

  it('renders a trusted image, blocks unsafe urls, and shows a failed or enlarged state', () => {
    const html = renderAnswer(`![Product pinout](${PINOUT})\n\n![Blocked image](https://evil.example/pixel.png)`);
    assert.match(html, new RegExp(`src="${PINOUT.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`));
    assert.match(html, /loading="lazy"/);
    assert.match(html, /referrerPolicy="no-referrer"/i);
    assert.match(html, /Blocked image/);
    assert.equal(html.includes('evil.example'), false);
    assert.equal(html.includes('javascript:'), false);
    const failed = renderToStaticMarkup(
      React.createElement(MarkdownImage, {src: PINOUT, alt: 'Missing pinout', initiallyFailed: true}),
    );
    assert.equal(failed.includes('<img'), false);
    assert.match(failed, /Missing pinout/);
    const unavailable = renderToStaticMarkup(React.createElement(MarkdownImage, {src: 'https://evil.example/x.png', alt: ''}));
    assert.equal(unavailable.includes('<img'), false);
    assert.match(unavailable, /Image unavailable/);
    const preview = renderToStaticMarkup(
      React.createElement(ImagePreview, {
        src: PINOUT,
        alt: 'Product pinout',
        onClose() {},
        closeLabel: 'Close image preview',
        previewLabel: 'Enlarged image',
      }),
    );
    assert.match(preview, /role="dialog"/);
    assert.match(preview, /Close image preview/);
    assert.match(preview, /referrerPolicy="no-referrer"/i);
    assert.equal(markdownImageModel({src: PINOUT, alt: 'Product pinout', failed: false}).kind, 'image');
    assert.equal(markdownImageModel({src: PINOUT, alt: 'Product pinout', failed: true}).kind, 'fallback');
    const viewport = {scrollTop: 80};
    const snapshot = captureViewPosition({closest: () => viewport});
    viewport.scrollTop = 10;
    restoreViewPosition(snapshot);
    assert.equal(viewport.scrollTop, 80);
  });
});

describe('citation marks and source cards', () => {
  it('renders evidence numbers as superscripts and leaves ordinary links unchanged', () => {
    const source = `Clock [E2](<${E2}>)[E6](https://wiki.seeedstudio.com/XIAO_ESP32C3_Pin_Multiplexing/). See the [getting started guide](${E2}).`;
    assert.equal(sanitizeChatMarkdown(source), source);
    const html = renderAnswer(`| Board | Source |\n| --- | --- |\n| C3 | ${source} |`);
    assert.match(html, new RegExp(`<a href="${E2}"[^>]*>2</a>`));
    assert.match(html, /<a href="https:\/\/wiki\.seeedstudio\.com\/XIAO_ESP32C3_Pin_Multiplexing\/"[^>]*>6<\/a>/);
    assert.match(html, />getting started guide</);
    assert.equal(html.includes('>E2<'), false);
    assert.equal(html.includes('²'), false);
    assert.match(html, /title="E2 /);
    assert.equal(evidenceMarker('E2').number, '2');
    assert.equal(evidenceMarker('Guide'), null);
    const plain = renderAnswer('See [E2] and [E1](<https://wiki.seeedstudio.com/Example-Guide/>).');
    assert.match(plain, /\[E2\]/);
    assert.equal((plain.match(/<a\b/g) || []).length, 1);
    assert.match(plain, /href="https:\/\/wiki\.seeedstudio\.com\/Example-Guide\/"/);
    const cited = renderAnswer(
      'See [E2] and [E1](<https://wiki.seeedstudio.com/Example-Guide/>). Code: `const mark = "[E2]"`.\n\n```md\n[E2]\n```\n\nOrdinary E2 and [E9] stay.',
      ['E1', 'E2'],
    );
    assert.match(cited, /<span class="evidencePlain">2<\/span>/);
    assert.equal(cited.includes('href="E2"'), false);
    assert.match(cited, /<a href="https:\/\/wiki\.seeedstudio\.com\/Example-Guide\/"[^>]*>1<\/a>/);
    assert.match(cited, /<code>const mark = &quot;\[E2\]&quot;<\/code>/);
    assert.match(cited, /<span class="token plain">\[E2\]<\/span>/);
    assert.match(cited, /Ordinary E2/);
    assert.match(cited, /\[E9\]/);
    assert.equal((cited.match(/class="evidencePlain"/g) || []).length, 1);
    const untouched = renderAnswer('Bare [E1] and [E2] stay.', ['E3']);
    assert.match(untouched, /\[E1\]/);
    assert.match(untouched, /\[E2\]/);
    assert.equal(untouched.includes('evidencePlain'), false);
    const css = readFileSync(new URL('../../../src/components/WikiAI/styles.module.css', import.meta.url), 'utf8');
    assert.match(css, /\.evidencePlain\s*\{[^}]*cursor:\s*default/);
    assert.equal(/\.evidencePlain\s*\{[^}]*border/.test(css), false);
    assert.equal(/\.evidencePlain\s*\{[^}]*pointer-events/.test(css), false);
    const hinted = renderToStaticMarkup(
      React.createElement(ReactMarkdown, {
        children: 'See [E2].',
        remarkPlugins: [remarkGfm, knowledgeCitePlugin(['E2'], 'evidencePlain', 'Seeed Knowledge Base — No public link')],
        urlTransform: markdownUrl,
        components: {a: ChatLink, img: MarkdownImage, code: MarkdownCode},
      }),
    );
    assert.match(hinted, /<span class="evidencePlain" title="Seeed Knowledge Base — No public link">2<\/span>/);
    assert.equal(hinted.includes('<a'), false);
    const markdownSource = readFileSync(
      new URL('../../../src/components/WikiAI/providers/AssistantUI/markdown.jsx', import.meta.url),
      'utf8',
    );
    assert.match(markdownSource, /knowledgeBaseIds/);
    assert.deepEqual(
      knowledgeBaseIds([
        {type: 'text', text: 'The support note is [E1]. The parts list is [E2].'},
        {
          type: 'data',
          name: 'wiki-agent-sources',
          data: {
            sources: [
              {id: 'E1', kind: 'knowledge-base', url: null},
              {id: 'E2', kind: 'knowledge-base', url: null, title: 'secret.pdf'},
              {id: 'E3', url: 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/'},
              {id: 'E4', kind: 'knowledge-base', url: 'https://wiki.seeedstudio.com/Example-Guide/'},
              {id: 'note', kind: 'knowledge-base', url: null},
            ],
          },
        },
      ]),
      ['E1', 'E2'],
    );
    const copied = copyableAnswerText({role: 'assistant', content: [{type: 'text', text: source}]});
    assert.equal(copied, source);
  });

  it('uses a real source title and otherwise shows a short host and path', () => {
    assert.equal(
      sourceCardLabel('Getting Started with Seeed Studio XIAO ESP32C3', E2),
      'Getting Started with Seeed Studio XIAO ESP32C3',
    );
    const compact = sourceCardLabel(LONG_URL, LONG_URL);
    assert.equal(compact.includes(LONG_URL), false);
    assert.match(compact, /^wiki\.seeedstudio\.com\//);
    assert.match(compact, /…/);
    assert.equal(compactSourceUrl('https://wiki.seeedstudio.com/'), 'wiki.seeedstudio.com');
    assert.equal(sourceCardLabel('', 'https://www.seeedstudio.com/product'), 'seeedstudio.com/product');
    const card = readFileSync(new URL('../../../src/components/WikiAI/components/SourceCard.jsx', import.meta.url), 'utf8');
    assert.match(card, /title=\{link\.href\}/);
    assert.match(card, /sourceCardLabel/);
    const linked = renderToStaticMarkup(
      React.createElement(SourceCard, {
        id: 'E1',
        title: 'Technical Support FAQ',
        url: 'https://wiki.seeedstudio.com/Example-Guide/',
      }),
    );
    assert.match(linked, /<a /);
    assert.match(linked, /href="https:\/\/wiki\.seeedstudio\.com\/Example-Guide\/"/);
    assert.match(linked, /target="_blank"/);
    assert.match(linked, /rel="noopener noreferrer"/);
    assert.match(linked, />E1</);
    assert.match(linked, /wiki\.seeedstudio\.com\/Example-Guide\//);
    assert.equal(linked.includes('Technical Support FAQ'), false);
    const knowledge = renderToStaticMarkup(
      React.createElement(SourceCard, {
        id: 'E2',
        kind: 'knowledge-base',
        title: 'secret-internal.pdf',
        url: null,
      }),
    );
    assert.equal(knowledge.includes('<a'), false);
    assert.equal(knowledge.includes('href='), false);
    assert.equal(knowledge.includes('secret-internal'), false);
    assert.match(knowledge, /Seeed Knowledge Base/);
    assert.match(knowledge, /No public link/);
    assert.match(knowledge, />E2</);
    assert.match(knowledge, /sourceCardStatic/);
    const dialog = renderToStaticMarkup(
      React.createElement(NewChatDialog, {
        open: true,
        creating: false,
        onCancel() {},
        onConfirm() {},
      }),
    );
    assert.match(dialog, /role="dialog"/);
    assert.match(dialog, /aria-modal="true"/);
    const labelled = dialog.match(/aria-labelledby="([^"]+)"/);
    const described = dialog.match(/aria-describedby="([^"]+)"/);
    assert.equal(dialog.includes(`id="${labelled[1]}"`), true);
    assert.equal(dialog.includes(`id="${described[1]}"`), true);
    assert.match(dialog, /Start a new chat\?/);
    assert.match(dialog, /Your current conversation will be cleared\./);
    assert.match(dialog, />Cancel</);
    assert.match(dialog, />New Chat</);
    assert.equal(dialog.indexOf('>Cancel<') < dialog.indexOf('>New Chat<'), true);
    assert.equal(
      renderToStaticMarkup(
        React.createElement(NewChatDialog, {open: false, onCancel() {}, onConfirm() {}}),
      ),
      '',
    );
    const wikiAi = readFileSync(new URL('../../../src/components/WikiAI/WikiAI.jsx', import.meta.url), 'utf8');
    assert.equal(wikiAi.includes("window.confirm(t('confirm.newChat'))"), false);
    assert.match(wikiAi, /window\.confirm\(t\('confirm\.switchMode'\)\)/);
  });
});

describe('waiting clock and locale keys', () => {
  it('counts from the first start and stops cleanly', () => {
    const clock = createWaitClock();
    const start = 1_000;
    assert.equal(clock.begin('m1', start), start);
    assert.equal(clock.begin('m1', start + 5000), start);
    assert.equal(clock.seconds('m1', start + 12000), 12);
    assert.equal(clock.seconds('m1', start + 1999), 1);
    clock.clear('m1');
    assert.equal(clock.seconds('m1', start + 12000), 0);
    clock.begin('m2', start);
    clock.clearAll();
    assert.equal(clock.seconds('m2', start + 3000), 0);
    const plan = planDefaultMock([{role: 'user', content: '代码渲染'}]);
    assert.equal(plan.events.some((event) => event.type === 'progress'), false);
    assert.equal(plan.waits[0], 2200);
    assert.equal(plan.events.at(-1).type, 'done');
    const joined = plan.events.filter((event) => event.type === 'delta').map((event) => event.text).join('');
    assert.equal(joined, RENDER_FIXTURE_TEXT);
    const normal = planDefaultMock([{role: 'user', content: 'How do I water a cactus?'}]);
    assert.equal(normal.events.some((event) => event.type === 'progress'), true);
  });

  it('keeps the same keys in five languages', () => {
    const keys = dictionaryKeys();
    assert.equal(missingLocaleKeys('en').length, 0);
    for (const locale of LOCALES) {
      assert.deepEqual(missingLocaleKeys(locale), []);
      assert.deepEqual(Object.keys(DICTIONARIES[locale]).sort(), keys.slice().sort());
      assert.match(translate(locale, 'agent.waitingTimed', {seconds: 12}), /12/);
      assert.match(translate(locale, 'pending.receivingTimed', {seconds: 3}), /3/);
      assert.notEqual(translate(locale, 'image.unavailable'), 'image.unavailable');
      assert.notEqual(translate(locale, 'image.close'), 'image.close');
      assert.notEqual(translate(locale, 'cite.hint', {id: 'E2'}), 'cite.hint');
      assert.notEqual(translate(locale, 'code.plain'), 'code.plain');
    }
    assert.equal(translate('zh-CN', 'header.newChat'), '新建对话');
    assert.equal(translate('zh-CN', 'composer.send'), '发送');
    assert.equal(translate('zh-CN', 'composer.stop'), '停止');
    assert.equal(translate('zh-CN', 'actions.copy'), '复制');
    assert.equal(translate('zh-CN', 'sources.label'), '参考来源');
    assert.equal(translate('en', 'confirm.newChatTitle'), 'Start a new chat?');
    assert.equal(translate('en', 'confirm.newChatBody'), 'Your current conversation will be cleared.');
    assert.equal(translate('en', 'sources.knowledgeBase'), 'Seeed Knowledge Base');
    assert.equal(translate('en', 'sources.noPublicLink'), 'No public link');
    assert.equal(translate('en', 'cite.knowledgeHint'), 'Seeed Knowledge Base — No public link');
    assert.equal(translate('zh-CN', 'cite.knowledgeHint'), 'Seeed 知识库 — 无公开访问链接');
    assert.equal(translate('ja', 'cite.knowledgeHint'), 'Seeed ナレッジベース — 公開リンクはありません');
    assert.equal(translate('es', 'cite.knowledgeHint'), 'Base de conocimiento de Seeed — Sin enlace público');
    assert.equal(translate('pt-BR', 'cite.knowledgeHint'), 'Base de conhecimento da Seeed — Sem link público');
    assert.equal(translate('zh-CN', 'confirm.newChatTitle'), '开始新对话？');
    assert.equal(translate('zh-CN', 'sources.knowledgeBase'), 'Seeed 知识库');
    assert.equal(translate('zh-CN', 'sources.noPublicLink'), '无公开链接');
    assert.notEqual(translate('ja', 'sources.noPublicLink'), translate('en', 'sources.noPublicLink'));
    assert.notEqual(translate('es', 'sources.knowledgeBase'), translate('en', 'sources.knowledgeBase'));
    assert.notEqual(translate('pt-BR', 'sources.noPublicLink'), translate('en', 'sources.noPublicLink'));
    assert.match(translate('zh-CN', 'agent.waitingTimed', {seconds: 12}), /思考中/);
    assert.notEqual(translate('zh-CN', 'agent.waitingTimed'), translate('en', 'agent.waitingTimed'));
    assert.equal(translate('zh-CN', 'support.entry'), '仍需要帮助？联系技术支持');
    assert.match(translate('ja', 'agent.waitingTimed', {seconds: 1}), /思考中/);
    assert.match(translate('es', 'agent.waitingTimed', {seconds: 1}), /Pensando/);
    assert.match(translate('pt-BR', 'agent.waitingTimed', {seconds: 1}), /Pensando/);
  });

  it('restores a saved answer that contains code and images', () => {
    const storage = memoryStorage();
    const created = ensureConversation('mock', storage);
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'mock',
      storage,
      item: {
        parentId: null,
        message: {
          id: 'a-code',
          role: 'assistant',
          createdAt: 1_700_000_000_000,
          status: {type: 'complete', reason: 'stop'},
          content: [
            {type: 'text', text: RENDER_FIXTURE_TEXT},
            {type: 'source', sourceType: 'url', id: 'source-1', url: E2, title: 'Getting Started with Seeed Studio XIAO ESP32C3'},
            {
              type: 'data',
              name: 'wiki-agent-turn',
              data: {
                conversationId: 'conv_demo_c3s3',
                turnId: 'turn_demo_compare',
                attemptId: 'attempt_demo_compare',
                feedbackAvailable: false,
                supportAvailable: false,
              },
            },
          ],
        },
      },
    });
    const saved = readConversation(storage);
    const message = saved.record.messages[0].message;
    assert.equal(message.content.find((part) => part.type === 'text').text, RENDER_FIXTURE_TEXT);
    assert.equal(message.createdAt, 1_700_000_000_000);
    const turn = message.content.find((part) => part.name === 'wiki-agent-turn').data;
    assert.equal(turn.turnId, 'turn_demo_compare');
    assert.equal(turn.attemptId, 'attempt_demo_compare');
    assert.equal(copyableAnswerText(message), RENDER_FIXTURE_TEXT);
    assert.match(renderAnswer(message.content[0].text), /pinMode/);
  });
});
