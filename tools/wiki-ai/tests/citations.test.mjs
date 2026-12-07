import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {copyableAnswerText, writeAnswerToClipboard} from '../../../src/components/WikiAI/api/messageActions.mjs';
import {
  linkifyPlainUrls,
  markdownUrl,
  safeLinkProps,
  safeMarkdownImageAlt,
  sanitizeChatMarkdown,
} from '../../../src/components/WikiAI/api/linkify.mjs';

const E2 = 'https://www.seeedstudio.com/Seeed-XIAO-ESP32C3-p-5431.html';
const E5 = 'https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C3-Tape-Reel-p-6471.html';
const CITATION =
  '- **芯片**：ESP32-C3 SoC，主频最高 **160 MHz** ' +
  `[E2](<${E2}>)[E5](<${E5}>)`;

function SafeImage({alt}) {
  const label = safeMarkdownImageAlt(alt);
  if (!label) {
    return null;
  }
  return React.createElement('span', null, label);
}

function SafeAnchor({href, children}) {
  const link = safeLinkProps(href);
  if (!link) {
    return React.createElement('span', null, children);
  }
  return React.createElement('a', link, children);
}

function renderMarkdown(source) {
  return renderToStaticMarkup(
    React.createElement(ReactMarkdown, {
      children: sanitizeChatMarkdown(source),
      remarkPlugins: [remarkGfm],
      urlTransform: markdownUrl,
      components: {a: SafeAnchor, img: SafeImage},
    }),
  );
}

function linkText(html, href) {
  const pattern = new RegExp(`<a href="${href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>([^<]*)</a>`);
  const match = html.match(pattern);
  return match ? match[1] : '';
}

describe('angle-bracket citations', () => {
  it('keeps a normal markdown link and still linkifies a bare URL', () => {
    const guide = '[Guide](https://wiki.seeedstudio.com/)';
    assert.equal(linkifyPlainUrls(guide), guide);
    assert.equal(sanitizeChatMarkdown(guide), guide);
    const html = renderMarkdown(`See https://wiki.seeedstudio.com/xiao/ today. ${guide}`);
    assert.equal(linkText(html, 'https://wiki.seeedstudio.com/xiao/'), 'https://wiki.seeedstudio.com/xiao/');
    assert.equal(linkText(html, 'https://wiki.seeedstudio.com/'), 'Guide');
    assert.match(html, /rel="noopener noreferrer"/);
  });

  it('renders consecutive angle-bracket citations without leftover syntax', () => {
    assert.equal(sanitizeChatMarkdown(CITATION), CITATION);
    const html = renderMarkdown(CITATION);
    assert.equal(html.includes('E2&gt;'), false);
    assert.equal(html.includes('E5&gt;'), false);
    assert.equal(html.includes('E2>)'), false);
    assert.equal(html.includes('E5>)'), false);
    assert.equal(linkText(html, E2), 'E2');
    assert.equal(linkText(html, E5), 'E5');
    assert.match(html, /<strong>160 MHz<\/strong>/);
    assert.match(html, /<strong>芯片<\/strong>/);
  });

  it('renders citations inside a heading and a table', () => {
    const heading = `## Pin map [E2](<${E2}>)`;
    const table = `| Board | Link |\n| --- | --- |\n| XIAO | [E2](<${E2}>)[E5](<${E5}>) |`;
    const html = renderMarkdown(`${heading}\n\n${table}`);
    assert.equal(linkText(html, E2), 'E2');
    assert.equal(linkText(html, E5), 'E5');
    assert.match(html, /<h2/);
    assert.match(html, /<table>/);
    assert.equal(html.includes('&gt;)'), false);
  });

  it('leaves citations inside code untouched and drops unsafe destinations', () => {
    const fenced = `\`\`\`md\n[E2](<${E2}>)\nhttps://wiki.seeedstudio.com/\n\`\`\`\n[Bad](<javascript:alert(1)>)\n[click](javascript:alert(1))`;
    const sanitized = sanitizeChatMarkdown(fenced);
    assert.match(sanitized, new RegExp(`\\[E2\\]\\(<${E2.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}>\\)`));
    assert.match(sanitized, /https:\/\/wiki\.seeedstudio\.com\//);
    assert.equal(sanitized.includes('[Bad]'), false);
    assert.equal(sanitized.includes('javascript:'), false);
    assert.match(sanitized, /Bad/);
    assert.match(sanitized, /click/);
    const html = renderMarkdown(fenced);
    assert.equal(html.includes('javascript:'), false);
    assert.equal(html.includes('<img'), false);
    assert.equal(html.includes('E2&gt;'), false);
  });

  it('joins a citation that arrived in separate chunks before rendering', () => {
    const chunks = [];
    for (let index = 0; index < CITATION.length; index += 11) {
      chunks.push(CITATION.slice(index, index + 11));
    }
    assert.ok(chunks.length > 3);
    const joined = chunks.join('');
    assert.equal(sanitizeChatMarkdown(joined), CITATION);
    const html = renderMarkdown(joined);
    assert.equal(linkText(html, E2), 'E2');
    assert.equal(linkText(html, E5), 'E5');
  });

  it('copies the original markdown instead of the rendered syntax', async () => {
    let written = '';
    const message = {
      role: 'assistant',
      content: [{type: 'text', text: CITATION}],
    };
    assert.equal(copyableAnswerText(message), CITATION);
    const copied = await writeAnswerToClipboard(message, {
      writeText(value) {
        written = value;
      },
    });
    assert.equal(copied.copied, true);
    assert.equal(written, CITATION);
    assert.equal(written.includes('E2>)'), false);
  });
});
