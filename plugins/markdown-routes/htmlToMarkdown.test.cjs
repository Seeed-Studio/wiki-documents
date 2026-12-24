'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { extractPageMarkdownFromHtml } = require('./htmlToMarkdown');

function wrapDoc(bodyHtml) {
  return `<!doctype html><html><body><main><article><h1>Sample Board</h1>${bodyHtml}</article></main></body></html>`;
}

test('converts minified tables with omitted closing tags, spans, multiline cells, and pipes', () => {
  const html = wrapDoc(`
    <table>
      <tr><th>Item<th>Standard<th>Plus
      <tr><td rowspan=2>Memory<td>8MB<br>PSRAM<td>16MB Flash
      <tr><td>Note A | B<td><p>Line 1</p><p>Line 2</p>
      <tr><td><br><td><br><td>
      <tr><td colspan=2>Merged Value<td>End
    </table>
  `);
  const md = extractPageMarkdownFromHtml(html, 'https://wiki.seeedstudio.com/sample/');
  assert.equal(
    md,
    [
      '# Sample Board',
      '',
      'URL: https://wiki.seeedstudio.com/sample/',
      '',
      '| Item | Standard | Plus |',
      '| --- | --- | --- |',
      '| Memory | 8MB<br>PSRAM | 16MB Flash |',
      '| Memory | Note A \\| B | Line 1<br>Line 2 |',
      '| Merged Value | Merged Value | End |',
    ].join('\n'),
  );
});

test('converts default and custom admonitions to blockquotes without touching details', () => {
  const html = wrapDoc(`
    <div class="theme-admonition theme-admonition-tip alert alert--success">
      <div class=admonitionHeading_uVvU><span class=admonitionIcon_HiR3><svg><path d="M0 0"/></svg></span>tip</div>
      <div class=admonitionContent_bl22><p>Use a data-capable USB-C cable.</p></div>
    </div>
    <div class="theme-admonition theme-admonition-caution alert alert--warning">
      <div class=admonitionHeading_uVvU><span class=admonitionIcon_HiR3><svg/></span>Power Limit</div>
      <div class=admonitionContent_bl22><ul><li>3.3 V logic only</li><li>Do not apply 5 V</li></ul></div>
    </div>
    <details class="details_B4FW alert alert--info">
      <summary>Click to expand</summary>
      <div class=collapsibleContent_VYua><p>Hidden detail body.</p></div>
    </details>
  `);
  const md = extractPageMarkdownFromHtml(html, 'https://wiki.seeedstudio.com/sample/');
  assert.ok(md.includes('> **TIP**: Use a data-capable USB-C cable.'));
  assert.ok(md.includes('> **CAUTION: Power Limit**:\n> - 3.3 V logic only\n> - Do not apply 5 V'));
  assert.ok(md.includes('<details>\n<summary>Click to expand</summary>\n\nHidden detail body.\n\n</details>'));
});

test('pairs tab labels with panels including nested tabs', () => {
  const html = wrapDoc(`
    <div class="tabs-container tabList_a">
      <ul role=tablist class=tabs>
        <li role=tab aria-selected=true>Windows
        <li role=tab aria-selected=false>macOS
      </ul>
      <div class=margin-top--md>
        <div role=tabpanel>
          <p>Windows setup</p>
          <div class="tabs-container tabList_b">
            <ul role=tablist>
              <li role=tab>GUI
              <li role=tab>CLI
            </ul>
            <div class=margin-top--md>
              <div role=tabpanel><p>Open IDE</p></div>
              <div role=tabpanel><p>Run arduino-cli</p></div>
            </div>
          </div>
        </div>
        <div role=tabpanel><p>macOS setup</p></div>
      </div>
    </div>
  `);
  const md = extractPageMarkdownFromHtml(html, 'https://wiki.seeedstudio.com/sample/');
  assert.ok(md.includes('**[Tab: Windows]**'));
  assert.ok(md.includes('**[Tab: GUI]**\n\nOpen IDE'));
  assert.ok(md.includes('**[Tab: CLI]**\n\nRun arduino-cli'));
  assert.ok(md.includes('**[Tab: macOS]**\n\nmacOS setup'));
});

test('preserves code block title, leading indentation, and dynamic fence length', () => {
  const html = wrapDoc(`
    <div class="language-cpp codeBlockContainer_x theme-code-block">
      <div class="codeBlockTitle_y">AI Prompt: Adapt demo</div>
      <div class="codeBlockContent_z">
        <pre class="prism-code language-cpp"><code><span class="token-line">  void setup() {<br></span><span class="token-line">    Serial.begin(115200);<br></span><span class="token-line">  }<br></span></code></pre>
      </div>
    </div>
    <div class="language-markdown codeBlockContainer_x theme-code-block">
      <pre><code><span class="token-line">\`\`\`bash<br></span><span class="token-line">echo hi<br></span><span class="token-line">\`\`\`<br></span></code></pre>
    </div>
  `);
  const md = extractPageMarkdownFromHtml(html, 'https://wiki.seeedstudio.com/sample/');
  assert.ok(md.includes('```cpp title="AI Prompt: Adapt demo"\n  void setup() {\n    Serial.begin(115200);\n  }\n```'));
  assert.ok(md.includes('````markdown\n```bash\necho hi\n```\n````'));
});

test('trims newlines inside href and img src attributes', () => {
  const html = wrapDoc(`
    <p><a href="https://www.seeedstudio.com/item.html\n        " target="_blank">Buy Now</a></p>
    <p><img src="https://files.seeedstudio.com/pic.png\n" alt="Board photo"></p>
  `);
  const md = extractPageMarkdownFromHtml(html, 'https://wiki.seeedstudio.com/sample/');
  assert.ok(md.includes('[Buy Now](https://www.seeedstudio.com/item.html)'));
  assert.ok(md.includes('![Board photo](https://files.seeedstudio.com/pic.png)'));
});

test('wraps inline code containing backticks with matching fences', () => {
  const html = wrapDoc('<p>Use <code>`foo`</code> and <code>a``b</code> in Markdown.</p>');
  const md = extractPageMarkdownFromHtml(html, 'https://wiki.seeedstudio.com/sample/');
  assert.ok(md.includes('`` `foo` ``'));
  assert.ok(md.includes('```a``b```'));
});

test('collapses block newlines in link text and encodes parentheses in href', () => {
  const html = wrapDoc(
    '<a href="https://example.com/Board_(v1.2).pdf"><p>Download</p><p>PDF</p></a>',
  );
  const md = extractPageMarkdownFromHtml(html, 'https://wiki.seeedstudio.com/sample/');
  assert.ok(md.includes('[Download PDF](https://example.com/Board_%28v1.2%29.pdf)'));
});

test('uses aria-selected tab label when lazy Tabs renders a single panel', () => {
  const html = wrapDoc(`
    <div class="tabs-container">
      <ul role=tablist class=tabs>
        <li role=tab aria-selected=false>GUI
        <li role=tab aria-selected=true>CLI
      </ul>
      <div class=margin-top--md>
        <div role=tabpanel><p>Run idf.py build</p></div>
      </div>
    </div>
  `);
  const md = extractPageMarkdownFromHtml(html, 'https://wiki.seeedstudio.com/sample/');
  assert.ok(md.includes('**[Tab: CLI]**\n\nRun idf.py build'));
  assert.ok(!md.includes('**[Tab: GUI]**'));
});
