import {isEvidenceId} from './linkify.mjs';

const URL_LABEL_LIMIT = 72;
const PUBLIC_TITLE_MAX = 160;
const FILE_EXTENSION =
  /\.(?:pdf|xlsx?|xls|csv|docx?|pptx?|json|xml|html?|zip|png|jpe?g|gif|svg|webp|md|txt|bin|ya?ml|7z)\b/i;
const PUBLIC_FILE_EXTENSION =
  /\.(?:pdf|zip|html?|png|jpe?g|gif|svg|webp|txt|csv|docx?|xlsx?|pptx?|md|bin|7z)$/i;
const PRODUCT_ID_SUFFIX = /-p-\d+$/i;

function truncateMiddle(value, max) {
  const text = String(value || '');
  if (text.length <= max) {
    return text;
  }
  if (max < 5) {
    return text.slice(0, max);
  }
  const body = max - 1;
  const head = Math.ceil(body / 2);
  const tail = Math.floor(body / 2);
  return `${text.slice(0, head)}…${text.slice(text.length - tail)}`;
}

function sameResource(title, url) {
  if (title === url) {
    return true;
  }
  try {
    return new URL(title).href === new URL(url).href;
  } catch {
    return false;
  }
}

export function compactSourceUrl(url) {
  const value = typeof url === 'string' ? url : '';
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return truncateMiddle(value, URL_LABEL_LIMIT);
  }
  const host = parsed.hostname.replace(/^www\./i, '');
  const path = parsed.pathname === '/' ? '' : parsed.pathname;
  const tail = `${path}${parsed.search || ''}`;
  const combined = `${host}${tail}`;
  if (combined.length <= URL_LABEL_LIMIT) {
    return combined;
  }
  const budget = Math.max(12, URL_LABEL_LIMIT - host.length);
  return host + truncateMiddle(tail, budget);
}

export function sourceCardLabel(title, url) {
  const trimmed = typeof title === 'string' ? title.trim() : '';
  if (trimmed && !sameResource(trimmed, url)) {
    return trimmed;
  }
  return compactSourceUrl(url);
}

export function isBazaarProductUrl(value) {
  if (typeof value !== 'string' || value.length === 0 || value.length > 2000 || /[\u0000-\u0020\\]/.test(value)) {
    return false;
  }
  let url;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== 'https:' || url.username || url.password) {
    return false;
  }
  if (url.port && url.port !== '443') {
    return false;
  }
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  if (host !== 'www.seeedstudio.com' && host !== 'seeedstudio.com') {
    return false;
  }
  return /^\/[^/?#]+-p-\d+\.html$/i.test(url.pathname);
}

export function isAcceptablePublicTitle(title, url) {
  if (typeof title !== 'string' || !isBazaarProductUrl(url)) {
    return false;
  }
  const text = title.trim();
  if (text.length < 1 || text.length > PUBLIC_TITLE_MAX) {
    return false;
  }
  if (/[\u0000-\u001F\u007F\u2028\u2029]/.test(text) || /[<>]/.test(text)) {
    return false;
  }
  if (/https?:\/\//i.test(text) || /:\/\//.test(text) || /\bwww\./i.test(text)) {
    return false;
  }
  if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)) {
    return false;
  }
  if (/[\\/]/.test(text) || /^[a-z]:/i.test(text) || /\.\.[\\/]/.test(text)) {
    return false;
  }
  if (FILE_EXTENSION.test(text) || /^\d{9}$/.test(text)) {
    return false;
  }
  return true;
}

export function projectedPublicTitle(title, url) {
  return isAcceptablePublicTitle(title, url) ? title.trim() : '';
}

function safeDecodeSegment(value) {
  if (typeof value !== 'string' || value.length === 0 || value === '.' || value === '..') {
    return '';
  }
  let current = value;
  for (let pass = 0; pass < 2; pass += 1) {
    if (!/%[0-9A-Fa-f]{2}/.test(current)) {
      break;
    }
    try {
      const decoded = decodeURIComponent(current);
      if (/[\u0000-\u001F\u007F<>]/.test(decoded) || /https?:\/\//i.test(decoded)) {
        return '';
      }
      current = decoded;
    } catch {
      return '';
    }
  }
  if (/%[0-9A-Fa-f]{2}/.test(current)) {
    return '';
  }
  return current;
}

function humanizeSegment(segment) {
  const pieces = segment
    .replace(/_+/g, ' ')
    .split('-')
    .map((piece) => piece.trim())
    .filter((piece) => piece.length > 0);
  if (pieces.length === 0) {
    return '';
  }
  const kept = [pieces[0]];
  for (let index = 1; index < pieces.length; index += 1) {
    const next = pieces[index];
    const prev = kept[kept.length - 1];
    if (/\d$/.test(prev) && /^[A-Za-z]\d{1,2}$/.test(next)) {
      kept[kept.length - 1] = `${prev}-${next}`;
    } else {
      kept.push(next);
    }
  }
  return kept.join(' ').replace(/\s+/g, ' ').trim();
}

export function readableSourceName(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return '';
  }
  const parts = parsed.pathname.split('/').filter(Boolean);
  if (parts.length === 0) {
    return '';
  }
  let segment = safeDecodeSegment(parts[parts.length - 1]);
  if (!segment) {
    return '';
  }
  segment = segment.replace(PUBLIC_FILE_EXTENSION, '').replace(PRODUCT_ID_SUFFIX, '');
  const name = humanizeSegment(segment);
  if (!name || name.length < 3 || name.length > PUBLIC_TITLE_MAX || !/[A-Za-z\u0080-\uFFFF]/.test(name)) {
    return '';
  }
  if (/^(index|default)$/i.test(name) || /[<>]/.test(name) || /https?:\/\//i.test(name)) {
    return '';
  }
  return name;
}

export function sourceHostLabel(url) {
  try {
    return new URL(url).hostname.replace(/^www\./i, '');
  } catch {
    return '';
  }
}

export function sourcePageUrl(url) {
  try {
    const parsed = new URL(url);
    parsed.hash = '';
    return parsed.href;
  } catch {
    return typeof url === 'string' ? url : '';
  }
}

export function sourceDisplayName(source) {
  const url = typeof source?.url === 'string' ? source.url : '';
  const publicTitle = projectedPublicTitle(source?.publicTitle, url);
  if (publicTitle) {
    return publicTitle;
  }
  const evidence = isEvidenceId(source?.id);
  if (!evidence) {
    const trusted = typeof source?.title === 'string' ? source.title.trim() : '';
    if (trusted && !sameResource(trusted, url)) {
      return trusted;
    }
    return sourceCardLabel(source?.title, url);
  }
  return readableSourceName(url) || compactSourceUrl(url);
}

function groupLabel(group) {
  for (const source of group.sources) {
    const publicTitle = projectedPublicTitle(source.publicTitle, source.url);
    if (publicTitle) {
      return publicTitle;
    }
  }
  const evidence = group.sources.some((source) => isEvidenceId(source.id));
  if (!evidence) {
    for (const source of group.sources) {
      const trusted = typeof source.title === 'string' ? source.title.trim() : '';
      if (trusted && !sameResource(trusted, source.url)) {
        return trusted;
      }
    }
    const first = group.sources[0] || {};
    return sourceCardLabel(first.title, group.pageUrl);
  }
  return readableSourceName(group.pageUrl) || compactSourceUrl(group.pageUrl);
}

export function groupSources(sources) {
  const groups = [];
  const byKey = new Map();
  const list = Array.isArray(sources) ? sources : [];
  for (const source of list) {
    if (!source || typeof source !== 'object' || Array.isArray(source)) {
      continue;
    }
    if (source.kind === 'knowledge-base' && source.url == null && isEvidenceId(source.id)) {
      let group = byKey.get('knowledge-base');
      if (!group) {
        group = {kind: 'knowledge-base', key: 'knowledge-base', sources: []};
        byKey.set('knowledge-base', group);
        groups.push(group);
      }
      group.sources.push(source);
      continue;
    }
    if (typeof source.url !== 'string' || source.url.length === 0) {
      continue;
    }
    let key = '';
    let pageUrl = source.url;
    try {
      const parsed = new URL(source.url);
      parsed.hash = '';
      key = parsed.href;
      pageUrl = parsed.href;
    } catch {
      key = `raw:${source.url}`;
      pageUrl = source.url;
    }
    let group = byKey.get(key);
    if (!group) {
      group = {
        kind: 'link',
        key,
        pageUrl,
        host: sourceHostLabel(pageUrl),
        sources: [],
      };
      byKey.set(key, group);
      groups.push(group);
    }
    group.sources.push(source);
  }
  for (const group of groups) {
    if (group.kind === 'link') {
      group.label = groupLabel(group);
    }
  }
  return groups;
}
