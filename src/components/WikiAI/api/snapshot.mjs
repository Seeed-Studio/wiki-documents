import {isSafeHttpUrl} from './linkify.mjs';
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
    return {...state, text: ''};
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
  if (state?.progress && state.progress.steps.length > 0) {
    content.push({
      type: 'data',
      id: 'agent-progress',
      name: 'agent-progress',
      data: state.progress,
    });
  }
  if (state?.text) {
    content.push({type: 'text', id: 'answer', text: state.text});
  }
  (state?.sources || []).forEach((source, index) => {
    content.push({
      type: 'source',
      sourceType: 'url',
      id: `source-${index + 1}`,
      url: source.url,
      title: source.title || source.url,
    });
  });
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

function firstSafeUrl(entry) {
  if (typeof entry === 'string') {
    return isSafeHttpUrl(entry) ? entry : '';
  }
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
    return '';
  }
  for (const value of Object.values(entry)) {
    if (typeof value === 'string' && isSafeHttpUrl(value)) {
      return value;
    }
  }
  return '';
}

export function safeReplySources(sources) {
  if (!Array.isArray(sources)) {
    return [];
  }
  const found = [];
  const seen = new Set();
  for (const entry of sources) {
    const url = firstSafeUrl(entry);
    if (!url || seen.has(url)) {
      continue;
    }
    seen.add(url);
    found.push({url, title: url});
  }
  return found;
}

export function safeSources(sources) {
  if (!Array.isArray(sources)) {
    return [];
  }
  return sources
    .filter((source) => source && isSafeHttpUrl(source.url))
    .map((source) => ({
      title: typeof source.title === 'string' && source.title.trim() ? source.title.trim() : source.url,
      url: source.url,
    }));
}
