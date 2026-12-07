const URL_PATTERN = /https?:\/\/[^\s<>)\]]+/g;

export function isSafeHttpUrl(value) {
  if (typeof value !== 'string' || value.length === 0 || value.length > 2000) {
    return false;
  }
  if (/[\u0000-\u0020\\]/.test(value)) {
    return false;
  }
  try {
    const url = new URL(value);
    if (url.username || url.password) {
      return false;
    }
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function markdownUrl(value) {
  return isSafeHttpUrl(value) ? value : '';
}

export function safeLinkProps(href) {
  const url = markdownUrl(href);
  if (!url) {
    return null;
  }
  return {
    href: url,
    target: '_blank',
    rel: 'noopener noreferrer',
  };
}

export function safeMarkdownImageAlt(alt) {
  return typeof alt === 'string' ? alt.trim() : '';
}

export const TRUSTED_IMAGE_HOSTS = new Set(['files.seeedstudio.com', 'media-cdn.seeedstudio.com']);

export function trustedImageUrl(value) {
  if (typeof value !== 'string' || value.length === 0 || value.length > 2000) {
    return '';
  }
  if (/[\u0000-\u0020\\]/.test(value)) {
    return '';
  }
  let url;
  try {
    url = new URL(value);
  } catch {
    return '';
  }
  if (url.protocol !== 'https:' || url.username || url.password) {
    return '';
  }
  if (url.port && url.port !== '443') {
    return '';
  }
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  if (!TRUSTED_IMAGE_HOSTS.has(host)) {
    return '';
  }
  return url.href;
}

export const EVIDENCE_ID_PATTERN = /^E\d{1,6}$/;

export function isEvidenceId(value) {
  return typeof value === 'string' && EVIDENCE_ID_PATTERN.test(value);
}

export function evidenceMarker(label) {
  if (typeof label !== 'string') {
    return null;
  }
  const text = label.trim();
  const match = /^E(\d+)$/.exec(text);
  if (!match) {
    return null;
  }
  return {id: text, number: match[1]};
}

export function nodeText(node) {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map((item) => nodeText(item)).join('');
  }
  if (node && typeof node === 'object' && node.props) {
    return nodeText(node.props.children);
  }
  return '';
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isInsideMarkdownLink(text, index) {
  const before = text.slice(Math.max(0, index - 3), index);
  return before.endsWith('](') || before.endsWith('<');
}

function markdownDestination(destination) {
  const text = destination.trim();
  if (text.startsWith('<') && text.endsWith('>') && text.length > 2) {
    return text.slice(1, -1).trim();
  }
  return text;
}

function parseMarkdownLink(text, start) {
  if (text[start] !== '[') {
    return null;
  }
  let index = start + 1;
  const labelStart = index;
  while (index < text.length && text[index] !== ']') {
    if (text[index] === '\\') {
      index += 2;
      continue;
    }
    index += 1;
  }
  if (text[index] !== ']') {
    return null;
  }
  const label = text.slice(labelStart, index);
  index += 1;
  if (text[index] !== '(') {
    return null;
  }
  index += 1;
  while (text[index] === ' ' || text[index] === '\t') {
    index += 1;
  }
  let destination = '';
  if (text[index] === '<') {
    const close = text.indexOf('>', index + 1);
    if (close === -1) {
      return null;
    }
    destination = text.slice(index, close + 1);
    index = close + 1;
    while (text[index] === ' ' || text[index] === '\t') {
      index += 1;
    }
    if (text[index] === '"' || text[index] === "'") {
      const quote = text[index];
      index += 1;
      while (index < text.length && text[index] !== quote) {
        index += 1;
      }
      if (text[index] !== quote) {
        return null;
      }
      index += 1;
      while (text[index] === ' ' || text[index] === '\t') {
        index += 1;
      }
    }
    if (text[index] !== ')') {
      return null;
    }
    return {label, destination, end: index + 1};
  }
  const destinationStart = index;
  while (index < text.length && text[index] !== ')' && !/\s/.test(text[index])) {
    index += 1;
  }
  if (text[index] !== ')' || index === destinationStart) {
    return null;
  }
  destination = text.slice(destinationStart, index);
  return {label, destination, end: index + 1};
}

export function linkifyPlainUrls(text) {
  if (typeof text !== 'string' || text.length === 0) {
    return '';
  }
  return text.replace(URL_PATTERN, (url, offset) => {
    if (isInsideMarkdownLink(text, offset)) {
      return url;
    }
    const trimmed = url.replace(/[.,;:!?]+$/g, '');
    const suffix = url.slice(trimmed.length);
    if (!isSafeHttpUrl(trimmed)) {
      return url;
    }
    return `[${trimmed}](${trimmed})${suffix}`;
  });
}

const CODE_REGION = /(```[\s\S]*?```|`[^`\n]+`|```[\s\S]*$)/g;
const DANGEROUS_HTML =
  /<\s*(script|iframe|object|embed|img|video|audio|source|link|meta|base)\b[^>]*>[\s\S]*?<\/\s*\1\s*>|<\s*(script|iframe|object|embed|img|video|audio|source|link|meta|base)\b[^>]*\/?\s*>/gi;

function imageAlt(alt) {
  return typeof alt === 'string' ? alt : '';
}

function stripDangerousHtml(text) {
  return text.replace(DANGEROUS_HTML, (match) => {
    if (!/^<\s*img\b/i.test(match)) {
      return '';
    }
    const alt = match.match(/\balt\s*=\s*["']([^"']*)["']/i);
    return alt ? alt[1] : '';
  });
}

function parseInlineImage(text, start) {
  if (text[start] !== '!' || text[start + 1] !== '[') {
    return null;
  }
  let index = start + 2;
  const labelStart = index;
  while (index < text.length && text[index] !== ']' && text[index] !== '\n') {
    if (text[index] === '\\' && index + 1 < text.length) {
      index += 2;
      continue;
    }
    index += 1;
  }
  if (text[index] !== ']') {
    return null;
  }
  const label = text.slice(labelStart, index);
  index += 1;
  if (text[index] === '[') {
    const close = text.indexOf(']', index + 1);
    if (close === -1 || text.slice(index, close).includes('\n')) {
      return null;
    }
    return {kind: 'reference', label, end: close + 1};
  }
  if (text[index] !== '(') {
    return null;
  }
  index += 1;
  while (text[index] === ' ' || text[index] === '\t') {
    index += 1;
  }
  let destination = '';
  if (text[index] === '<') {
    const close = text.indexOf('>', index + 1);
    if (close === -1 || text.slice(index, close).includes('\n')) {
      return null;
    }
    destination = text.slice(index + 1, close).trim();
    index = close + 1;
  } else {
    const destinationStart = index;
    let depth = 0;
    while (index < text.length && text[index] !== '\n' && !/\s/.test(text[index])) {
      if (text[index] === '(') {
        depth += 1;
      } else if (text[index] === ')') {
        if (depth === 0) {
          break;
        }
        depth -= 1;
      }
      index += 1;
    }
    if (index === destinationStart) {
      return null;
    }
    destination = text.slice(destinationStart, index);
  }
  while (text[index] === ' ' || text[index] === '\t') {
    index += 1;
  }
  if (text[index] === '"' || text[index] === "'") {
    const quote = text[index];
    index += 1;
    while (index < text.length && text[index] !== quote && text[index] !== '\n') {
      index += 1;
    }
    if (text[index] !== quote) {
      return null;
    }
    index += 1;
    while (text[index] === ' ' || text[index] === '\t') {
      index += 1;
    }
  }
  if (text[index] !== ')') {
    return null;
  }
  return {kind: 'inline', label, destination, end: index + 1};
}

function normalizeMarkdownImages(text) {
  let result = '';
  let index = 0;
  while (index < text.length) {
    if (text[index] === '!' && text[index + 1] === '[') {
      const image = parseInlineImage(text, index);
      if (image) {
        if (image.kind === 'inline' && trustedImageUrl(image.destination)) {
          result += text.slice(index, image.end);
        } else {
          result += imageAlt(image.label);
        }
        index = image.end;
        continue;
      }
    }
    result += text[index];
    index += 1;
  }
  return result;
}

function stripUnsafeLinks(text) {
  let result = '';
  let index = 0;
  while (index < text.length) {
    const open = text.indexOf('[', index);
    if (open === -1) {
      result += text.slice(index);
      break;
    }
    result += text.slice(index, open);
    const link = parseMarkdownLink(text, open);
    if (!link) {
      result += '[';
      index = open + 1;
      continue;
    }
    const url = markdownDestination(link.destination);
    result += isSafeHttpUrl(url) ? text.slice(open, link.end) : link.label;
    index = link.end;
  }
  return result.replace(/<([a-z][a-z0-9+.-]*:[^>\s]+)>/gi, (match, url) => (isSafeHttpUrl(url) ? match : ''));
}

function sanitizeProse(text) {
  return stripUnsafeLinks(linkifyPlainUrls(normalizeMarkdownImages(stripDangerousHtml(text))));
}

function mapOutsideCode(text, transform) {
  const pattern = new RegExp(CODE_REGION.source, CODE_REGION.flags);
  let result = '';
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    result += transform(text.slice(last, match.index));
    result += match[0];
    last = match.index + match[0].length;
  }
  result += transform(text.slice(last));
  return result;
}

export function sanitizeChatMarkdown(text) {
  if (typeof text !== 'string' || text.length === 0) {
    return '';
  }
  return mapOutsideCode(text, sanitizeProse);
}

function citationIndex(sources) {
  const byId = new Map();
  if (!Array.isArray(sources)) {
    return byId;
  }
  for (const source of sources) {
    if (!source || typeof source !== 'object' || !isEvidenceId(source.id) || byId.has(source.id)) {
      continue;
    }
    byId.set(source.id, source);
  }
  return byId;
}

function sameCitationUrl(left, right) {
  if (typeof left !== 'string' || typeof right !== 'string' || !isSafeHttpUrl(left) || !isSafeHttpUrl(right)) {
    return false;
  }
  try {
    return new URL(left).href === new URL(right).href;
  } catch {
    return false;
  }
}

function confirmedLinkCitation(link, byId) {
  if (!link || !isEvidenceId(link.label)) {
    return false;
  }
  const source = byId.get(link.label);
  if (!source || typeof source.url !== 'string') {
    return false;
  }
  return sameCitationUrl(markdownDestination(link.destination), source.url);
}

function confirmedPlainCitation(label, next, byId) {
  if (!isEvidenceId(label) || next === '(') {
    return false;
  }
  const source = byId.get(label);
  return Boolean(source && source.kind === 'knowledge-base' && source.url == null);
}

const COPY_PUNCTUATION = /^[。．.，,；;：:！!？?、）】」]/;

function joinAroundRemoval(before, after) {
  let left = before;
  let right = after;
  const lineTail = left.split(/\r\n|\n|\r/).pop();
  if (/^[ \t]*$/.test(lineTail)) {
    if (/^[ \t]+/.test(right)) {
      right = right.replace(/^[ \t]+/, '');
    }
    return left + right;
  }
  if (/[ \t]+$/.test(left)) {
    if (right === '' || /^[\r\n]/.test(right) || COPY_PUNCTUATION.test(right)) {
      left = left.replace(/[ \t]+$/, '');
    } else if (/^[ \t]+/.test(right)) {
      left = left.replace(/[ \t]+$/, '');
      right = right.replace(/^[ \t]+/, ' ');
    }
  }
  return left + right;
}

function mergeCitationRanges(text, ranges) {
  const merged = [];
  for (const range of ranges) {
    const previous = merged[merged.length - 1];
    if (previous) {
      const gap = text.slice(previous[1], range[0]);
      if (/^[ \t]*$/.test(gap)) {
        previous[1] = range[1];
        continue;
      }
    }
    merged.push([range[0], range[1]]);
  }
  return merged;
}

function removeCitationRanges(text, ranges) {
  if (ranges.length === 0) {
    return text;
  }
  const merged = mergeCitationRanges(text, ranges);
  const parts = [];
  let cursor = 0;
  for (const [start, end] of merged) {
    parts.push(text.slice(cursor, start));
    cursor = end;
  }
  parts.push(text.slice(cursor));
  let result = parts[0];
  for (let index = 1; index < parts.length; index += 1) {
    result = joinAroundRemoval(result, parts[index]);
  }
  return result;
}

function stripProseCitations(text, byId) {
  const ranges = [];
  let index = 0;
  while (index < text.length) {
    if (text[index] === '!' && text[index + 1] === '[') {
      const image = parseInlineImage(text, index);
      if (image) {
        index = image.end;
        continue;
      }
    }
    if (text[index] !== '[') {
      index += 1;
      continue;
    }
    const link = parseMarkdownLink(text, index);
    if (link) {
      if (confirmedLinkCitation(link, byId)) {
        ranges.push([index, link.end]);
      }
      index = link.end;
      continue;
    }
    const close = text.indexOf(']', index + 1);
    if (close === -1 || text.slice(index + 1, close).includes('\n')) {
      index += 1;
      continue;
    }
    const label = text.slice(index + 1, close);
    if (confirmedPlainCitation(label, text[close + 1], byId)) {
      ranges.push([index, close + 1]);
      index = close + 1;
      continue;
    }
    index += 1;
  }
  return removeCitationRanges(text, ranges);
}

export function stripConfirmedCitations(text, sources) {
  if (typeof text !== 'string' || text.length === 0) {
    return '';
  }
  const byId = citationIndex(sources);
  if (byId.size === 0) {
    return text;
  }
  return mapOutsideCode(text, (prose) => stripProseCitations(prose, byId));
}
