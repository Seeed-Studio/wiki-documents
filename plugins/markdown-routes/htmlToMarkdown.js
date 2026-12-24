'use strict';

const cheerio = require('cheerio');

const NOISE_SELECTORS = [
  '.theme-edit-this-page',
  '.theme-last-updated',
  '.pagination-nav',
  '.theme-doc-breadcrumbs',
  '.theme-doc-footer',
  '.theme-doc-version-badge',
  '.theme-doc-version-banner',
  '.theme-doc-toc-mobile',
  '[data-copy-page-button-container]',
  '[data-copy-page-helper]',
  '.hash-link',
  'button',
  '.copy-code-button',
  '.buttonGroup',
  '.clean-btn',
  'script',
  'style',
].join(', ');

const ALERT_TYPE_MAP = {
  success: 'TIP',
  secondary: 'NOTE',
  info: 'INFO',
  warning: 'CAUTION',
  danger: 'DANGER',
};

const BLOCK_LIKE_PREFIX_RE = /^(?:[-*+]\s|\d+\.\s|>\s?|#{1,6}\s|\||`{3,}|~{3,})/;

function cleanInlineText(text) {
  return String(text || '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\u00A0/g, ' ')
    .replace(/\s+/g, ' ');
}

function cleanUrl(raw) {
  return String(raw || '')
    .replace(/[\r\n\t]+/g, '')
    .trim();
}

function getClasses($el) {
  return String($el.attr('class') || '')
    .split(/\s+/)
    .filter(Boolean);
}

function hasClass($el, cls) {
  return getClasses($el).includes(cls);
}

function normalizeSpacing(markdown) {
  return String(markdown || '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function joinInline(parts) {
  let out = '';
  for (const part of parts) {
    if (!part) continue;
    if (!out) {
      out = part;
      continue;
    }
    const prevLast = out[out.length - 1];
    const nextFirst = part[0];
    if (
      prevLast === ' ' ||
      prevLast === '\n' ||
      nextFirst === ' ' ||
      nextFirst === '\n' ||
      prevLast === '(' ||
      prevLast === '[' ||
      /^[,.;:!?)\]]/.test(part)
    ) {
      out += part;
    } else {
      out += ` ${part}`;
    }
  }
  return out;
}

function escapeTableCell(text) {
  let s = String(text || '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]*\n+[ \t]*/g, '<br>')
    .replace(/(?:\s*<br>\s*)+/gi, '<br>')
    .replace(/^(?:<br>)+|(?:<br>)+$/gi, '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
  // GFM splits table cells on unescaped pipes before parsing inline code spans.
  s = s.replace(/\|/g, '\\|');
  return s;
}

function parseSpan(raw, allowZero) {
  if (raw === undefined || raw === null || raw === '') return 1;
  const n = parseInt(String(raw), 10);
  if (Number.isNaN(n) || n < 0) return 1;
  if (n === 0) return allowZero ? 0 : 1;
  return n;
}

function makeFence(code, language, title) {
  const matches = String(code || '').match(/`{3,}/g);
  const maxRun = matches ? Math.max(...matches.map((m) => m.length)) : 2;
  const fence = '`'.repeat(Math.max(3, maxRun + 1));
  const lang = language || '';
  const titleAttr = title ? ` title="${title.replace(/"/g, '\\"')}"` : '';
  return `${fence}${lang}${titleAttr}\n${code}\n${fence}`;
}

function extractLanguage($el) {
  const cls = String($el.attr('class') || '');
  const match = cls.match(/language-([a-zA-Z0-9_+-]+)/);
  return match ? match[1] : '';
}

function extractCodeText($, $pre) {
  const $code = $pre.find('code').first();
  const $target = $code.length ? $code : $pre;
  const $tokenLines = $target.find('.token-line');

  let lines;
  if ($tokenLines.length > 0) {
    lines = [];
    $tokenLines.each((_, lineEl) => {
      const $line = $(lineEl).clone();
      $line.find('br').remove();
      const text = $line.text().replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/\u00A0/g, ' ');
      lines.push(text);
    });
  } else {
    const raw = $target.text().replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/\u00A0/g, ' ').replace(/\r\n/g, '\n');
    lines = raw.split('\n');
  }

  // Drop leading/trailing blank lines only so indentation on line 1 is preserved.
  while (lines.length > 0 && lines[0].trim() === '') {
    lines.shift();
  }
  while (lines.length > 0 && lines[lines.length - 1].trim() === '') {
    lines.pop();
  }
  return lines.join('\n');
}

function convertCodeBlock($, el) {
  const $el = $(el);
  const $titleEl = $el.children('[class*="codeBlockTitle"]').first();
  const title = $titleEl.length ? cleanInlineText($titleEl.text()).trim() : '';
  const $pre = $el.find('pre').first();
  if (!$pre.length) {
    return '';
  }
  const $code = $pre.find('code').first();
  const lang = extractLanguage($el) || extractLanguage($pre) || ($code.length ? extractLanguage($code) : '');
  const codeText = extractCodeText($, $pre);
  return `\n\n${makeFence(codeText, lang, title)}\n\n`;
}

function convertBarePre($, el) {
  const $pre = $(el);
  const $code = $pre.find('code').first();
  const lang = extractLanguage($pre) || ($code.length ? extractLanguage($code) : '');
  const codeText = extractCodeText($, $pre);
  return `\n\n${makeFence(codeText, lang, '')}\n\n`;
}

function convertTable($, tableEl) {
  const $table = $(tableEl);
  const groups = [];
  $table.children('thead, tbody, tfoot, tr').each((_, child) => {
    const tag = (child.tagName || '').toLowerCase();
    if (tag === 'tr') {
      groups.push([child]);
    } else {
      const trs = $(child).children('tr').toArray();
      if (trs.length > 0) {
        groups.push(trs);
      }
    }
  });

  if (groups.length === 0) {
    return '';
  }

  const rows = [];
  const rowGroupBounds = [];
  groups.forEach((trs) => {
    const start = rows.length;
    trs.forEach((tr) => rows.push(tr));
    const end = rows.length;
    for (let r = start; r < end; r += 1) {
      rowGroupBounds[r] = end;
    }
  });

  const grid = Array.from({ length: rows.length }, () => []);
  rows.forEach((tr, rowIndex) => {
    let col = 0;
    const cells = $(tr).children('th, td').toArray();
    cells.forEach((cell) => {
      const $cell = $(cell);
      const colSpan = parseSpan($cell.attr('colspan'), false);
      const rawRowSpan = parseSpan($cell.attr('rowspan'), true);
      const groupEnd = rowGroupBounds[rowIndex];
      const rowEnd = rawRowSpan === 0 ? groupEnd : Math.min(groupEnd, rowIndex + rawRowSpan);

      while (grid[rowIndex].slice(col, col + colSpan).some((val) => val !== undefined)) {
        col += 1;
      }

      const rawMd = renderChildren($, cell, { inTableCell: true });
      const cellText = escapeTableCell(rawMd);

      for (let r = rowIndex; r < rowEnd; r += 1) {
        for (let c = col; c < col + colSpan; c += 1) {
          grid[r][c] = cellText;
        }
      }
      col += colSpan;
    });
  });

  const width = grid.reduce((max, row) => Math.max(max, row.length), 0);
  if (width === 0) {
    return '';
  }

  const normalizedRows = grid
    .map((row) => Array.from({ length: width }, (_, i) => row[i] ?? ''))
    .filter((row, idx) => idx === 0 || row.some((cell) => cell !== ''));

  if (normalizedRows.length === 0) {
    return '';
  }

  const header = `| ${normalizedRows[0].join(' | ')} |`;
  const separator = `| ${Array(width).fill('---').join(' | ')} |`;
  const bodyLines = normalizedRows.slice(1).map((row) => `| ${row.join(' | ')} |`);

  return `\n\n${[header, separator, ...bodyLines].join('\n')}\n\n`;
}

function convertAdmonition($, el) {
  const $el = $(el);
  const classes = getClasses($el);

  let type = '';
  const themeClass = classes.find((c) => c.startsWith('theme-admonition-') && c !== 'theme-admonition');
  if (themeClass) {
    type = themeClass.slice('theme-admonition-'.length).toUpperCase();
  } else {
    const alertClass = classes.find((c) => c.startsWith('alert--'));
    if (alertClass) {
      const key = alertClass.slice('alert--'.length);
      type = ALERT_TYPE_MAP[key] || key.toUpperCase();
    }
  }
  if (!type) {
    type = 'NOTE';
  }

  const $headingEl = $el.children('[class*="admonitionHeading"]').first();
  let headingText = '';
  if ($headingEl.length) {
    const $headingClone = $headingEl.clone();
    $headingClone.find('svg, [class*="admonitionIcon"]').remove();
    headingText = cleanInlineText($headingClone.text()).trim();
  }

  const isDefaultHeading = !headingText || headingText.toLowerCase() === type.toLowerCase();
  const headerLabel = isDefaultHeading ? `**${type}**` : `**${type}: ${headingText}**`;

  const $contentEl = $el.children('[class*="admonitionContent"]').first();
  const body = normalizeSpacing($contentEl.length ? renderChildren($, $contentEl[0], {}) : '');
  if (!body) {
    return `\n\n> ${headerLabel}\n\n`;
  }

  if (!body.includes('\n') && !BLOCK_LIKE_PREFIX_RE.test(body)) {
    return `\n\n> ${headerLabel}: ${body}\n\n`;
  }

  const quotedBody = body
    .split('\n')
    .map((line) => (line.trim() === '' ? '>' : `> ${line}`))
    .join('\n');
  return `\n\n> ${headerLabel}:\n${quotedBody}\n\n`;
}

function formatInlineCode(text) {
  if (!text) return '';
  const runs = text.match(/`+/g) || [];
  const maxRun = runs.reduce((max, run) => Math.max(max, run.length), 0);
  const fence = '`'.repeat(maxRun + 1);
  const needsPadding =
    text.startsWith('`') ||
    text.endsWith('`') ||
    (text.startsWith(' ') && text.endsWith(' ') && /\S/.test(text));
  return needsPadding ? `${fence} ${text} ${fence}` : `${fence}${text}${fence}`;
}

function convertTabs($, el) {
  const $el = $(el);
  const tabItems = $el
    .children('ul[role="tablist"]')
    .first()
    .children('li[role="tab"]')
    .toArray()
    .map((li) => ({
      label: cleanInlineText($(li).text()).trim(),
      selected: $(li).attr('aria-selected') === 'true',
    }));

  let panels = $el.children('[role="tabpanel"]').toArray();
  if (panels.length === 0) {
    $el.children('div').each((_, child) => {
      if (panels.length === 0) {
        const nested = $(child).children('[role="tabpanel"]').toArray();
        if (nested.length > 0) {
          panels = nested;
        }
      }
    });
  }

  if (panels.length === 0) {
    return renderChildren($, el, {});
  }

  const sections = [];
  panels.forEach((panel, idx) => {
    const label =
      panels.length === 1 && tabItems.length > 1
        ? (tabItems.find((item) => item.selected) || tabItems[0]).label || 'Tab 1'
        : (tabItems[idx] && tabItems[idx].label) || `Tab ${idx + 1}`;
    const body = normalizeSpacing(renderChildren($, panel, {}));
    if (body) {
      sections.push(`**[Tab: ${label}]**\n\n${body}`);
    }
  });

  return sections.length > 0 ? `\n\n${sections.join('\n\n')}\n\n` : '';
}

function convertList($, listEl, ordered, depth) {
  const indent = '  '.repeat(depth);
  const items = [];
  $(listEl)
    .children('li')
    .each((idx, li) => {
      const marker = ordered ? `${idx + 1}.` : '-';
      const content = renderChildren($, li, { listDepth: depth + 1 });
      const lines = normalizeSpacing(content).split('\n');
      if (lines.length === 1 && lines[0] === '') {
        return;
      }
      const firstLine = `${indent}${marker} ${lines[0]}`;
      const restLines = lines.slice(1).map((line) => (line === '' ? '' : `${indent}  ${line}`));
      items.push([firstLine, ...restLines].join('\n'));
    });

  if (items.length === 0) {
    return '';
  }
  return `\n\n${items.join('\n')}\n\n`;
}

function convertDetails($, el) {
  const $el = $(el);
  const $summary = $el.children('summary').first();
  const summaryText = $summary.length ? cleanInlineText($summary.text()).trim() : 'Details';

  const parts = [];
  $el.contents().each((_, child) => {
    if ($summary.length && child === $summary[0]) {
      return;
    }
    parts.push(renderNode($, child, {}));
  });
  const body = normalizeSpacing(parts.join(''));
  if (!body) {
    return `\n\n**${summaryText}**\n\n`;
  }
  return `\n\n<details>\n<summary>${summaryText}</summary>\n\n${body}\n\n</details>\n\n`;
}

function renderChildren($, parentEl, ctx = {}) {
  const parts = [];
  const childNodes = parentEl.children || $(parentEl).contents().toArray();
  childNodes.forEach((child) => {
    parts.push(renderNode($, child, ctx));
  });
  return ctx.inTableCell ? parts.join(' ').replace(/[ \t]+\n|\n[ \t]+/g, '\n') : joinInline(parts);
}

function renderNode($, node, ctx = {}) {
  if (!node) return '';
  if (node.type === 'text') {
    return cleanInlineText(node.data);
  }
  if (node.type !== 'tag') {
    return '';
  }

  const tag = node.name.toLowerCase();
  const $el = $(node);
  const inTableCell = Boolean(ctx.inTableCell);
  const listDepth = ctx.listDepth || 0;

  if (tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'h4' || tag === 'h5' || tag === 'h6') {
    const level = Number(tag[1]);
    const text = cleanInlineText(renderChildren($, node, { ...ctx, inTableCell: false })).trim();
    if (!text) return '';
    return inTableCell ? `**${text}**\n` : `\n\n${'#'.repeat(level)} ${text}\n\n`;
  }

  if (tag === 'p') {
    const text = renderChildren($, node, ctx).trim();
    if (!text) return '';
    return inTableCell ? `${text}\n` : `\n\n${text}\n\n`;
  }

  if (tag === 'br') {
    return inTableCell ? '\n' : '\n';
  }

  if (tag === 'hr') {
    return inTableCell ? '\n' : '\n\n---\n\n';
  }

  if (tag === 'strong' || tag === 'b') {
    const inner = renderChildren($, node, ctx).trim();
    return inner ? `**${inner}**` : '';
  }

  if (tag === 'em' || tag === 'i') {
    const inner = renderChildren($, node, ctx).trim();
    return inner ? `*${inner}*` : '';
  }

  if (tag === 'code') {
    const parentTag = node.parent && node.parent.name ? node.parent.name.toLowerCase() : '';
    if (parentTag === 'pre') {
      return $el.text();
    }
    const text = cleanInlineText($el.text()).trim();
    return formatInlineCode(text);
  }

  if (tag === 'pre') {
    return inTableCell ? formatInlineCode(cleanInlineText($el.text()).trim()) : convertBarePre($, node);
  }

  if (tag === 'a') {
    const rawHref = cleanUrl($el.attr('href'));
    const href = rawHref.replace(/\(/g, '%28').replace(/\)/g, '%29');
    const inner = renderChildren($, node, ctx).replace(/\s*\n+\s*/g, ' ').trim();
    if (!inner) return '';
    if (href && !href.startsWith('#')) {
      return `[${inner}](${href})`;
    }
    return inner;
  }

  if (tag === 'img') {
    const src = cleanUrl($el.attr('src'));
    const alt = cleanInlineText($el.attr('alt')).trim();
    return src ? `![${alt}](${src})` : '';
  }

  if (tag === 'table') {
    if (inTableCell) {
      return cleanInlineText($el.text()).trim();
    }
    return convertTable($, node);
  }

  if (tag === 'ul' || tag === 'ol') {
    if (inTableCell) {
      const items = [];
      $el.children('li').each((idx, li) => {
        const prefix = tag === 'ol' ? `${idx + 1}. ` : '- ';
        const text = renderChildren($, li, { inTableCell: true }).trim();
        if (text) items.push(`${prefix}${text}`);
      });
      return `${items.join('\n')}\n`;
    }
    return convertList($, node, tag === 'ol', listDepth);
  }

  if (tag === 'blockquote') {
    const body = normalizeSpacing(renderChildren($, node, {}));
    if (!body) return '';
    if (inTableCell) return body;
    return `\n\n${body.split('\n').map((l) => (l ? `> ${l}` : '>')).join('\n')}\n\n`;
  }

  if (tag === 'details') {
    return inTableCell ? cleanInlineText($el.text()).trim() : convertDetails($, node);
  }

  if (tag === 'div' || tag === 'section' || tag === 'article') {
    if (hasClass($el, 'theme-admonition')) {
      return inTableCell ? cleanInlineText($el.text()).trim() : convertAdmonition($, node);
    }
    if (hasClass($el, 'tabs-container')) {
      return inTableCell ? cleanInlineText($el.text()).trim() : convertTabs($, node);
    }
    if (hasClass($el, 'theme-code-block')) {
      return inTableCell ? `\`${cleanInlineText($el.text()).trim()}\`` : convertCodeBlock($, node);
    }
    const inner = renderChildren($, node, ctx);
    if (inTableCell) {
      return inner.trim() ? `${inner.trim()}\n` : '';
    }
    return inner ? `${inner}\n` : '';
  }

  return renderChildren($, node, ctx);
}

function extractPageMarkdownFromHtml(html, pageUrl, options = {}) {
  const requireDocContent = options.requireDocContent !== false;
  const $ = cheerio.load(String(html || ''));
  let $target = $('main article').first();
  if (!$target.length) {
    $target = $('main .markdown').first();
  }
  if (requireDocContent && !$target.length) {
    return '';
  }
  if (!$target.length) {
    $target = $('main').first();
  }
  if (!$target.length) {
    return '';
  }

  $target.find(NOISE_SELECTORS).remove();

  const $h1 = $target.find('h1').first();
  const title = $h1.length ? cleanInlineText($h1.text()).trim() : 'Documentation Page';
  $h1.remove();

  const content = normalizeSpacing(renderChildren($, $target[0], {}));
  return `# ${title}\n\nURL: ${pageUrl}\n\n${content}`;
}

module.exports = {
  extractPageMarkdownFromHtml,
};
