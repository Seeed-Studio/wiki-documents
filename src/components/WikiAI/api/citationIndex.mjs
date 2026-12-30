import {isEvidenceId, isSafeHttpUrl} from './linkify.mjs';
import {safeSources} from './snapshot.mjs';
import {sourceDisplayName, sourcePageUrl} from './sourceLabel.mjs';

const SITE_LABELS = {
  'wiki.seeedstudio.com': 'Seeed Wiki',
  'www.seeedstudio.com': 'Seeed Studio',
  'seeedstudio.com': 'Seeed Studio',
  'files.seeedstudio.com': 'Seeed Files',
  'github.com': 'GitHub',
  'docs.espressif.com': 'Espressif',
};

export function parsedHostname(url) {
  if (!isSafeHttpUrl(url)) {
    return '';
  }
  try {
    return new URL(url).hostname.toLowerCase().replace(/\.$/, '');
  } catch {
    return '';
  }
}

export function siteCapsuleLabel(url) {
  const host = parsedHostname(url);
  if (!host) {
    return '';
  }
  return SITE_LABELS[host] || host;
}

export function citationIndex(sources) {
  const byId = new Map();
  for (const source of safeSources(sources)) {
    if (!source || !isEvidenceId(source.id) || byId.has(source.id)) {
      continue;
    }
    byId.set(source.id, source);
  }
  return byId;
}

export function sameCitationUrl(left, right) {
  if (typeof left !== 'string' || typeof right !== 'string' || !isSafeHttpUrl(left) || !isSafeHttpUrl(right)) {
    return false;
  }
  try {
    return new URL(left).href === new URL(right).href;
  } catch {
    return false;
  }
}

export function confirmedPublicCitation(id, url, byId) {
  if (!isEvidenceId(id) || !(byId instanceof Map)) {
    return null;
  }
  const source = byId.get(id);
  if (!source || typeof source.url !== 'string' || !sameCitationUrl(url, source.url)) {
    return null;
  }
  return source;
}

export function confirmedKnowledgeCitation(id, byId) {
  if (!isEvidenceId(id) || !(byId instanceof Map)) {
    return null;
  }
  const source = byId.get(id);
  if (!source || source.kind !== 'knowledge-base' || source.url != null) {
    return null;
  }
  return source;
}

export function messageCitationSources(content) {
  if (!Array.isArray(content)) {
    return [];
  }
  const sources = [];
  for (const part of content) {
    if (!part || part.type !== 'data' || part.name !== 'wiki-agent-sources' || !part.data) {
      continue;
    }
    sources.push(...safeSources(part.data.sources));
  }
  return sources;
}

export function citationSourcesKey(sources) {
  return safeSources(sources)
    .map((source) => [source.id || '', source.kind || '', source.url || '', source.publicTitle || ''].join('\t'))
    .join('\n');
}

export function sourcesFromCitationKey(key) {
  if (typeof key !== 'string' || key.length === 0) {
    return [];
  }
  const sources = [];
  for (const line of key.split('\n')) {
    const [id, kind, url, publicTitle] = line.split('\t');
    if (kind === 'knowledge-base' && id) {
      sources.push({id, kind: 'knowledge-base', url: null});
      continue;
    }
    if (!url) {
      continue;
    }
    const source = {url};
    if (id) {
      source.id = id;
    }
    if (publicTitle) {
      source.publicTitle = publicTitle;
    }
    sources.push(source);
  }
  return sources;
}

function urlHash(url) {
  try {
    return new URL(url).hash || '';
  } catch {
    return '';
  }
}

function safeDecodeFragment(value) {
  if (typeof value !== 'string' || value.length === 0) {
    return '';
  }
  let current = value.replace(/^#/, '');
  if (!current || current === '.' || current === '..') {
    return '';
  }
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

export function readableChapterName(url) {
  const hash = urlHash(url);
  if (!hash || hash === '#') {
    return '';
  }
  const decoded = safeDecodeFragment(hash);
  if (!decoded) {
    return '';
  }
  const name = decoded
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!name || name.length < 2 || name.length > 80 || /[<>]/.test(name) || /https?:\/\//i.test(name)) {
    return '';
  }
  if (!/[A-Za-z\u0080-\uFFFF0-9]/.test(name)) {
    return '';
  }
  return name;
}

export function chapterDisplayName(url, index, fallback) {
  return readableChapterName(url) || (typeof fallback === 'function' ? fallback(index) : '') || '';
}

function uniqueLinks(sources) {
  const links = [];
  const seen = new Set();
  for (const source of sources) {
    if (!source || typeof source.url !== 'string' || seen.has(source.url) || !isSafeHttpUrl(source.url)) {
      continue;
    }
    seen.add(source.url);
    links.push({
      url: source.url,
      hash: urlHash(source.url),
      chapter: readableChapterName(source.url),
    });
  }
  return links;
}

export function groupCiteDocuments(sources) {
  const documents = [];
  const byPage = new Map();
  for (const source of sources) {
    if (!source || typeof source.url !== 'string' || !isSafeHttpUrl(source.url)) {
      continue;
    }
    const pageUrl = sourcePageUrl(source.url) || source.url;
    let document = byPage.get(pageUrl);
    if (!document) {
      document = {
        pageUrl,
        host: parsedHostname(pageUrl),
        title: sourceDisplayName(source),
        sources: [],
      };
      byPage.set(pageUrl, document);
      documents.push(document);
    }
    document.sources.push(source);
    if (!document.title) {
      document.title = sourceDisplayName(source);
    }
  }
  for (const document of documents) {
    document.links = uniqueLinks(document.sources);
    if (!document.title) {
      document.title = document.pageUrl;
    }
  }
  return documents;
}

export function groupBlockCitations(citations) {
  const pills = [];
  const siteIndex = new Map();
  let knowledge = null;
  const seenPublic = new Set();
  const seenKnowledge = new Set();
  for (const citation of Array.isArray(citations) ? citations : []) {
    if (!citation || !citation.source) {
      continue;
    }
    if (citation.kind === 'knowledge-base') {
      const id = citation.source.id;
      if (!isEvidenceId(id) || seenKnowledge.has(id)) {
        continue;
      }
      seenKnowledge.add(id);
      if (!knowledge) {
        knowledge = {kind: 'knowledge-base', key: 'knowledge-base', sources: []};
        pills.push(knowledge);
      }
      knowledge.sources.push(citation.source);
      continue;
    }
    const url = citation.source.url;
    const host = parsedHostname(url);
    if (!host || seenPublic.has(url)) {
      continue;
    }
    seenPublic.add(url);
    let pill = siteIndex.get(host);
    if (!pill) {
      pill = {
        kind: 'site',
        key: `site:${host}`,
        host,
        label: siteCapsuleLabel(url),
        sources: [],
      };
      siteIndex.set(host, pill);
      pills.push(pill);
    }
    pill.sources.push(citation.source);
  }
  for (const pill of pills) {
    if (pill.kind === 'site') {
      pill.documents = groupCiteDocuments(pill.sources);
    }
  }
  return pills.filter((pill) => (pill.kind === 'knowledge-base' ? pill.sources.length > 0 : pill.documents.length > 0));
}
