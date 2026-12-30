import {isEvidenceId, isSafeHttpUrl} from './linkify.mjs';
import {projectedPublicTitle} from './sourceLabel.mjs';
import {
  applyActivityMilestone,
  applyProgressEvent,
  finishProgress,
  markActivityGenerating,
  replaceActivitySnapshot,
} from './progress.mjs';
import {sanitizeTurn} from './sessionState.mjs';

export function createAnswerState(now) {
  return {
    text: '',
    sources: [],
    progress: null,
    queue: null,
    startedAt: now,
  };
}

export function applyAnswerEvent(state, event, now) {
  if (!state || !event || typeof event !== 'object') {
    return state;
  }
  if (event.type === 'delta' && typeof event.text === 'string' && event.text) {
    return {...state, text: state.text + event.text, progress: markActivityGenerating(state.progress)};
  }
  if (event.type === 'reset') {
    return {...state, text: '', sources: []};
  }
  if (event.type === 'queue') {
    const position = event.position;
    if (typeof position !== 'number' || !Number.isInteger(position) || position < 0) {
      return state;
    }
    const waitSeconds = Number.isInteger(event.waitSeconds) && event.waitSeconds >= 0 ? event.waitSeconds : 0;
    return {...state, queue: position > 0 ? {position, waitSeconds} : null};
  }
  if (event.type === 'activity') {
    const progress = applyActivityMilestone(state.progress, event, state.startedAt);
    if (!progress || progress === state.progress) {
      return state;
    }
    return {...state, progress};
  }
  if (event.type === 'result') {
    const text = typeof event.text === 'string' ? event.text : '';
    const progress = Array.isArray(event.activity)
      ? replaceActivitySnapshot(state.progress, event.activity, state.startedAt)
      : state.progress;
    return {
      ...state,
      text,
      sources: safeSources(event.sources),
      turn: sanitizeTurn(event.turn),
      progress: finishProgress(progress, 'completed', now),
    };
  }
  if (event.type === 'sources') {
    return {...state, sources: safeSources(event.sources)};
  }
  if (event.type === 'progress') {
    const progress = applyProgressEvent(state.progress, event, now);
    return progress === state.progress ? state : {...state, progress};
  }
  if (event.type === 'done') {
    return {...state, progress: finishProgress(state.progress, 'completed', now)};
  }
  return state;
}

export function answerContent(state) {
  const content = [];
  const queue = state?.queue && state.queue.position > 0 ? state.queue : null;
  const steps = state?.progress && Array.isArray(state.progress.steps) ? state.progress.steps : [];
  if (steps.length > 0 || queue) {
    const data = state.progress
      ? {...state.progress}
      : {steps: [], source: 'activity', outcome: 'running', phase: 'planning'};
    if (queue) {
      data.queue = queue;
    }
    content.push({
      type: 'data',
      id: 'agent-progress',
      name: 'agent-progress',
      data,
    });
  }
  if (state?.text) {
    content.push({type: 'text', id: 'answer', text: state.text});
  }
  const sources = safeSources(state?.sources);
  if (sources.length > 0) {
    content.push({
      type: 'data',
      id: 'wiki-agent-sources',
      name: 'wiki-agent-sources',
      data: {sources: sources.map(contentSource)},
    });
  }
  if (state?.turn) {
    content.push({
      type: 'data',
      id: 'wiki-agent-turn',
      name: 'wiki-agent-turn',
      data: state.turn,
    });
  }
  return content;
}

const KNOWLEDGE_BASE_SOURCES = new Set([
  'Technical Support FAQ',
  'Bill of materials',
  'Jetson workbook',
  'Bazaar catalog',
]);

function hasOwn(entry, key) {
  return Object.prototype.hasOwnProperty.call(entry, key);
}

function checkedEvidenceId(entry) {
  if (!entry || !hasOwn(entry, 'id') || entry.id == null || entry.id === '') {
    return {ok: true, id: ''};
  }
  const id = isEvidenceId(entry.id) ? entry.id : '';
  return id ? {ok: true, id} : {ok: false, id: ''};
}

function isKnowledgeBaseEntry(entry) {
  if (typeof entry.source === 'string') {
    return KNOWLEDGE_BASE_SOURCES.has(entry.source);
  }
  return entry.kind === 'knowledge-base';
}

function knowledgeBaseSource(entry) {
  const id = checkedEvidenceId(entry);
  if (!id.ok || !id.id || !isKnowledgeBaseEntry(entry)) {
    return null;
  }
  return {id: id.id, kind: 'knowledge-base', url: null};
}

function urlSource(entry, url, keepTitle) {
  const id = checkedEvidenceId(entry);
  if (!id.ok) {
    return null;
  }
  const next = {url};
  if (id.id) {
    next.id = id.id;
  }
  const title = keepTitle && typeof entry.title === 'string' ? entry.title.trim() : '';
  next.title = title || url;
  const publicTitle = projectedPublicTitle(entry.publicTitle, url);
  if (publicTitle) {
    next.publicTitle = publicTitle;
  }
  return next;
}

function projectReplySource(entry) {
  if (typeof entry === 'string') {
    return isSafeHttpUrl(entry) ? {url: entry, title: entry} : null;
  }
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
    return null;
  }
  if (hasOwn(entry, 'url')) {
    if (entry.url === null) {
      return knowledgeBaseSource(entry);
    }
    if (typeof entry.url === 'string' && isSafeHttpUrl(entry.url)) {
      return urlSource(entry, entry.url, false);
    }
    return null;
  }
  if (hasOwn(entry, 'href') && typeof entry.href === 'string' && isSafeHttpUrl(entry.href)) {
    return urlSource(entry, entry.href, false);
  }
  return null;
}

function keptSource(entry) {
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
    return null;
  }
  if (typeof entry.url === 'string' && isSafeHttpUrl(entry.url)) {
    return urlSource(entry, entry.url, true);
  }
  if (entry.url === null) {
    return knowledgeBaseSource(entry);
  }
  return null;
}

function dedupeSources(entries) {
  const found = [];
  const seenIds = new Set();
  const seenUrls = new Set();
  for (const entry of entries) {
    if (!entry) {
      continue;
    }
    if (entry.id) {
      if (seenIds.has(entry.id)) {
        continue;
      }
      seenIds.add(entry.id);
    } else if (typeof entry.url === 'string') {
      if (seenUrls.has(entry.url)) {
        continue;
      }
      seenUrls.add(entry.url);
    }
    found.push(entry);
  }
  return found;
}

function contentSource(source) {
  if (source.kind === 'knowledge-base') {
    return {id: source.id, kind: 'knowledge-base', url: null};
  }
  const next = {url: source.url};
  if (source.id) {
    next.id = source.id;
  }
  if (typeof source.title === 'string' && source.title.trim() && source.title.trim() !== source.url) {
    next.title = source.title.trim();
  }
  const publicTitle = projectedPublicTitle(source.publicTitle, source.url);
  if (publicTitle) {
    next.publicTitle = publicTitle;
  }
  return next;
}

export {projectedPublicTitle};

export function safeReplySources(sources) {
  if (!Array.isArray(sources)) {
    return [];
  }
  return dedupeSources(sources.map(projectReplySource));
}

export function safeSources(sources) {
  if (!Array.isArray(sources)) {
    return [];
  }
  return dedupeSources(sources.map(keptSource));
}
