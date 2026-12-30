import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {describe, it} from 'node:test';

const {copyableAnswerText} = await import('../../../src/components/WikiAI/api/messageActions.mjs');
const {
  compactSourceUrl,
  groupSources,
  isAcceptablePublicTitle,
  readableSourceName,
  sourceDisplayName,
} = await import('../../../src/components/WikiAI/api/sourceLabel.mjs');

const GROVE = 'https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/';
const GROVE_START = `${GROVE}#start-the-arduino-ide`;
const GROVE_QUERY = `${GROVE}?sku=110061077`;
const PRODUCT = 'https://www.seeedstudio.com/XIAO-ESP32S3-p-5627.html';
const PRODUCT_C3 = 'https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C3-p-5431.html';
const PRODUCT_KIT = 'https://www.seeedstudio.com/Grove-Beginner-Kit-for-Arduino-p-110061077.html';

function twentySources() {
  const sources = ['', '#start-the-arduino-ide', '#grove-beginner-kit', '#pin', '#faq'].map((hash, index) => ({
    id: `E${index + 1}`,
    url: `${GROVE}${hash}`,
  }));
  sources.push({id: 'E6', url: GROVE_QUERY});
  for (let number = 7; number <= 18; number += 1) {
    sources.push({id: `E${number}`, url: `https://wiki.seeedstudio.com/Page-${number}/`});
  }
  sources.push({id: 'E19', kind: 'knowledge-base', url: null});
  sources.push({id: 'E20', kind: 'knowledge-base', url: null, title: 'secret.pdf', publicTitle: 'Should Not Show'});
  return sources;
}

describe('source labels and groups', () => {
  it('builds a readable name without dropping model tokens', () => {
    assert.equal(readableSourceName(`${GROVE}`), 'Grove Beginner Kit For Arduino');
    assert.equal(
      readableSourceName('https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/'),
      'xiao esp32s3 getting started',
    );
    assert.equal(
      readableSourceName('https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/'),
      'XIAO ESP32C3 Getting Started',
    );
    assert.equal(readableSourceName('https://wiki.seeedstudio.com/XIAO-ESP32-S3-Sense/'), 'XIAO ESP32-S3 Sense');
    assert.equal(readableSourceName(PRODUCT), 'XIAO ESP32S3');
    assert.equal(readableSourceName(PRODUCT_C3), 'Seeed Studio XIAO ESP32C3');
    assert.equal(
      readableSourceName('https://files.seeedstudio.com/wiki/XIAO-ESP32S3-Datasheet.pdf'),
      'XIAO ESP32S3 Datasheet',
    );
    assert.equal(readableSourceName('https://wiki.seeedstudio.com/'), '');
    assert.equal(readableSourceName('https://wiki.seeedstudio.com/%E0%A4%A'), '');
    assert.equal(readableSourceName('https://wiki.seeedstudio.com/%3Cscript%3E/'), '');
    assert.equal(
      sourceDisplayName({id: 'E1', url: GROVE, title: 'Technical Support FAQ'}),
      'Grove Beginner Kit For Arduino',
    );
    assert.equal(
      sourceDisplayName({url: GROVE, title: 'Getting Started with XIAO ESP32S3'}),
      'Getting Started with XIAO ESP32S3',
    );
    assert.equal(sourceDisplayName({url: GROVE, title: GROVE}), compactSourceUrl(GROVE));
  });

  it('accepts only a safe title on a Seeed product URL', () => {
    assert.equal(isAcceptablePublicTitle('Seeed Studio XIAO ESP32S3', PRODUCT), true);
    assert.equal(isAcceptablePublicTitle('X'.repeat(160), PRODUCT), true);
    assert.equal(isAcceptablePublicTitle('XIAO 102010388', PRODUCT), true);
    assert.equal(isAcceptablePublicTitle('X'.repeat(161), PRODUCT), false);
    assert.equal(isAcceptablePublicTitle('102010388', PRODUCT), false);
    assert.equal(isAcceptablePublicTitle('<b>Kit</b>', PRODUCT), false);
    assert.equal(isAcceptablePublicTitle('https://secret.internal/x', PRODUCT), false);
    assert.equal(isAcceptablePublicTitle('buyer@example.com', PRODUCT), false);
    assert.equal(isAcceptablePublicTitle('C:\\secret\\file', PRODUCT), false);
    assert.equal(isAcceptablePublicTitle('notes.pdf', PRODUCT), false);
    assert.equal(isAcceptablePublicTitle('Line\nbreak', PRODUCT), false);
    assert.equal(isAcceptablePublicTitle('Seeed Studio XIAO ESP32S3', 'http://www.seeedstudio.com/XIAO-ESP32S3-p-5627.html'), false);
    assert.equal(isAcceptablePublicTitle('Seeed Studio XIAO ESP32S3', 'https://wiki.seeedstudio.com/XIAO-ESP32S3-p-5627.html'), false);
    assert.equal(isAcceptablePublicTitle('Seeed Studio XIAO ESP32S3', 'https://www.seeedstudio.com.evil.com/XIAO-p-1.html'), false);
    assert.equal(isAcceptablePublicTitle('Nice Catalog Name', null), false);
  });

  it('groups 0, 1, 5, and 20 sources without merging different pages', () => {
    assert.equal(groupSources([]).length, 0);
    assert.equal(groupSources(null).length, 0);
    const one = groupSources([{id: 'E1', url: GROVE}]);
    assert.equal(one.length, 1);
    assert.equal(one[0].sources[0].url, GROVE);
    const five = groupSources(
      [GROVE, 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/', PRODUCT, 'http://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/', GROVE_QUERY].map(
        (url, index) => ({id: `E${index + 1}`, url}),
      ),
    );
    assert.equal(five.length, 5);
    const sources = twentySources();
    assert.equal(sources.length, 20);
    const groups = groupSources(sources);
    assert.equal(groups.length, 15);
    assert.deepEqual(
      groups[0].sources.map((source) => source.id),
      ['E1', 'E2', 'E3', 'E4', 'E5'],
    );
    assert.equal(groups[0].pageUrl.includes('#'), false);
    assert.equal(groups[0].sources[1].url, GROVE_START);
    assert.equal(groups.find((group) => group.sources.some((source) => source.id === 'E6')).sources.length, 1);
    assert.equal(groups.find((group) => group.sources.some((source) => source.id === 'E6')).pageUrl, GROVE_QUERY);
    const knowledge = groups.find((group) => group.kind === 'knowledge-base');
    assert.deepEqual(knowledge.sources.map((source) => source.id), ['E19', 'E20']);
    assert.equal(knowledge.sources[1].title, 'secret.pdf');
    assert.equal(knowledge.sources[1].url, null);
  });
});

describe('bottom sources ui removed', () => {
  it('does not render a collapsed sources list in the answer panel', () => {
    const panel = readFileSync(new URL('../../../src/components/WikiAI/providers/AssistantUI/index.jsx', import.meta.url), 'utf8');
    assert.equal(panel.includes('SourceList'), false);
    assert.equal(panel.includes('SourceCard'), false);
    assert.match(panel, /Source: SourcePart/);
    assert.match(panel, /'wiki-agent-sources': AgentSources/);
    assert.match(panel, /function SourcePart\(\) \{\s*return null;/);
    assert.match(panel, /function AgentSources\(\) \{\s*return null;/);
    assert.match(panel, /wiki-agent-sources/);
    const snapshot = readFileSync(new URL('../../../src/components/WikiAI/api/snapshot.mjs', import.meta.url), 'utf8');
    assert.match(snapshot, /name: 'wiki-agent-sources'/);
    const markdown = readFileSync(
      new URL('../../../src/components/WikiAI/providers/AssistantUI/markdown.jsx', import.meta.url),
      'utf8',
    );
    assert.match(markdown, /messageCitationSources/);
  });

  it('keeps trusted titles available for citation previews without a sources footer', () => {
    const groups = groupSources([
      {id: 'E1', url: PRODUCT, publicTitle: 'Seeed Studio XIAO ESP32S3', title: '102010388'},
      {id: 'E2', url: PRODUCT_C3, publicTitle: '102010388', title: 'notes.pdf'},
      {id: 'E3', url: PRODUCT_KIT, publicTitle: 'buyer@example.com'},
      {id: 'E4', url: 'https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/', publicTitle: 'Nice Wiki', title: 'internal-notes.pdf'},
      {id: 'E5', kind: 'knowledge-base', url: null, publicTitle: 'Nice Catalog Name', title: 'secret.pdf'},
    ]);
    assert.equal(groups[0].label, 'Seeed Studio XIAO ESP32S3');
    assert.equal(sourceDisplayName({id: 'E2', url: PRODUCT_C3, publicTitle: '102010388', title: 'notes.pdf'}), 'Seeed Studio XIAO ESP32C3');
    assert.equal(sourceDisplayName({id: 'E3', url: PRODUCT_KIT, publicTitle: 'buyer@example.com'}), 'Grove Beginner Kit for Arduino');
    assert.equal(
      sourceDisplayName({
        id: 'E4',
        url: 'https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/',
        publicTitle: 'Nice Wiki',
        title: 'internal-notes.pdf',
      }),
      'Wio Terminal Getting Started',
    );
    assert.equal(groups.find((group) => group.kind === 'knowledge-base').sources[0].url, null);
    assert.equal(groups.map((group) => group.label).includes('102010388'), false);
    assert.equal(groups.map((group) => group.label).includes('notes.pdf'), false);
    assert.equal(groups.map((group) => group.label).includes('Nice Wiki'), false);
  });
});

describe('copy without confirmed citations', () => {
  const groveSources = [
    {id: 'E17', url: GROVE},
    {id: 'E21', url: GROVE_START},
    {id: 'E1', kind: 'knowledge-base', url: null},
    {id: 'E2', kind: 'knowledge-base', url: null},
    {id: 'E11', kind: 'knowledge-base', url: null},
  ];

  function copied(text, sources = groveSources) {
    return copyableAnswerText({
      role: 'assistant',
      content: [
        {type: 'text', text},
        {type: 'data', name: 'wiki-agent-sources', data: {sources}},
      ],
    });
  }

  it('preserves word boundaries on both sides of inline code when copying', () => {
    assert.equal(copied('Use `GPIO`[E2] for output.'), 'Use `GPIO` for output.');
    assert.equal(copied('Use [E2]`GPIO` now.'), 'Use `GPIO` now.');
    assert.equal(copied('`A`[E1][E2] `B`'), '`A` `B`');
    assert.equal(copied('Use ``a`b``[E17](<' + GROVE + '>) as input.'), 'Use ``a`b`` as input.');
    assert.equal(copied('Use `GPIO` [E2].'), 'Use `GPIO`.');
    assert.equal(copied('使用`GPIO`[E2]输出。'), '使用`GPIO`输出。');
    assert.equal(copied('`[E2]`\r\n[E2] Next line.'), '`[E2]`\r\nNext line.');
    assert.equal(copied('A &amp; B \\[E2] sample.'), 'A &amp; B \\[E2] sample.');
  });

  it('keeps markdown and ordinary links while removing confirmed citations', () => {
    const before = [
      '推荐使用 **Grove Beginner Kit** [E17](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>)[E21](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/#start-the-arduino-ide>)。',
      '',
      '详细操作请参考 [入门教程](https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/)。',
    ].join('\n');
    const after = [
      '推荐使用 **Grove Beginner Kit**。',
      '',
      '详细操作请参考 [入门教程](https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/)。',
    ].join('\n');
    assert.equal(copied(before), after);
    assert.equal(copied('See [E1][E2][E11] now.'), 'See now.');
    assert.equal(copied('Keep  two spaces.\n\nNext [E17](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>) line.'), 'Keep  two spaces.\n\nNext line.');
  });

  it('keeps citations inside other code forms, escapes, and reference links', () => {
    const prose = 'Use **Grove** [E17](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>)[E21](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/#start-the-arduino-ide>) and [E1][E2][E11].';
    const text = [
      prose,
      '',
      '~~~md',
      '[E1][E2]',
      '[E17](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>)',
      '~~~',
      '',
      '~~~~',
      '```',
      '[E11]',
      '````',
      '~~~~',
      '',
      '    [E1]',
      '    [E17](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>)',
      '',
      'Inline ``[E1]`` and ``` `[E17](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>)` ``` stay.',
      '',
      'Escaped \\[E1] and \\[E17](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>).',
      '',
      'See [the guide][E17] and [E1][grove].',
      '',
      '[E11]: https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/',
      '',
      'After the blocks [E1] remains removed.',
    ].join('\n');
    const result = copied(text);
    assert.match(result, /Use \*\*Grove\*\* and\./);
    assert.match(result, /~~~md\n\[E1\]\[E2\]\n\[E17\]\(<https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\/>\)\n~~~/);
    assert.match(result, /~~~~\n```\n\[E11\]\n````\n~~~~/);
    assert.match(result, /    \[E1\]\n    \[E17\]\(<https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\/>\)/);
    assert.match(result, /Inline ``\[E1\]`` and ``` `\[E17\]\(<https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\/>\)` ``` stay\./);
    assert.match(result, /Escaped \\\[E1\] and \\\[E17\]\(<https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\/>\)\./);
    assert.match(result, /See \[the guide\]\[E17\] and \[E1\]\[grove\]\./);
    assert.match(result, /\[E11\]: https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\//);
    assert.match(result, /After the blocks remains removed\./);
    const crlf = copied('~~~\r\n[E1]\r\n~~~\r\nSee [E1].');
    assert.equal(crlf, '~~~\r\n[E1]\r\n~~~\r\nSee.');
  });

  it('leaves code, images, unknown ids, and unconfirmed links in place', () => {
    const text = [
      'Keep  two [E99](<https://wiki.seeedstudio.com/Not-A-Source/>) spaces.',
      '',
      'Wrong target [E17](<https://wiki.seeedstudio.com/Other-Page/>).',
      '',
      'Linked id stays as text [E17] when it has no knowledge-base source.',
      '',
      '- **Keep** this',
      '- [入门教程](https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/)',
      '',
      '| Board | Note |',
      '| --- | --- |',
      '| ESP32-S3 | [E17](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>) |',
      '',
      '![E17](https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/)',
      '',
      '行内代码：`[E17](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>)`',
      '',
      '```md',
      '[E17](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>)',
      '[E1]',
      '```',
    ].join('\n');
    const result = copied(text, [{id: 'E17', url: GROVE}]);
    assert.match(result, /Keep {2}two \[E99\]\(<https:\/\/wiki\.seeedstudio\.com\/Not-A-Source\/>\) spaces\./);
    assert.match(result, /Wrong target \[E17\]\(<https:\/\/wiki\.seeedstudio\.com\/Other-Page\/>\)\./);
    assert.match(result, /Linked id stays as text \[E17\] when it has no knowledge-base source\./);
    assert.match(result, /- \*\*Keep\*\* this/);
    assert.match(result, /- \[入门教程\]\(https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\/\)/);
    assert.match(result, /\| Board \| Note \|/);
    assert.match(result, /\| --- \| --- \|/);
    assert.match(result, /\| ESP32-S3 \| \|/);
    assert.match(result, /!\[E17\]\(https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\/\)/);
    assert.match(result, /行内代码：`\[E17\]\(<https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\/>\)`/);
    assert.match(result, /```md\n\[E17\]\(<https:\/\/wiki\.seeedstudio\.com\/Grove-Beginner-Kit-For-Arduino\/>\)\n\[E1\]\n```/);
    assert.equal(result.includes('Seeed Knowledge Base'), false);
    assert.equal(result.trimEnd().endsWith('```'), true);
    const css = readFileSync(new URL('../../../src/components/WikiAI/styles.module.css', import.meta.url), 'utf8');
    assert.equal(css.includes('.sourceList'), false);
    assert.equal(css.includes('.sourceToggle'), false);
    const panel = readFileSync(new URL('../../../src/components/WikiAI/providers/AssistantUI/index.jsx', import.meta.url), 'utf8');
    assert.equal(panel.includes('SourceList'), false);
    assert.equal(panel.includes('localStorage'), false);
  });
});
