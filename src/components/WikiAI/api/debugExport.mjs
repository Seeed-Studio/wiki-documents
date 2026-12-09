import {toPublicErrorText} from './errors.mjs';
import {readTurn} from './sessionState.mjs';
import {projectedPublicTitle, safeSources} from './snapshot.mjs';
import {readConversation} from '../storage/conversation.mjs';

export const WIKI_AI_VERSION = '0.4.7-wiki-ai-chat-poc';

const INCOMPLETE_REASONS = new Set(['cancelled', 'tool-calls', 'length', 'content-filter', 'other', 'error']);
const API_MODES = new Set(['mock', 'real', 'agent']);

let liveSource = null;

export function setDebugLiveSource(getSnapshot) {
  const source = typeof getSnapshot === 'function' ? getSnapshot : null;
  liveSource = source;
  return () => {
    if (liveSource === source) {
      liveSource = null;
    }
  };
}

export function buildDebugExport({locale = null, apiMode = null, now = new Date(), storage, live} = {}) {
  const date = now instanceof Date ? now : new Date(now);
  const zone = recordedZone(date);
  const read = readConversation(storage);
  const record = read.status === 'saved' ? read.record : null;
  const snapshot = live === undefined ? (liveSource ? liveSource() : null) : live;
  const storedMessages = record ? repositoryMessages(record) : [];
  const liveMessages = snapshot ? repositoryMessages(snapshot.repository) : [];
  const storedId = record && typeof record.conversationId === 'string' ? record.conversationId : null;
  const liveId = snapshot && typeof snapshot.conversationId === 'string' ? snapshot.conversationId : null;
  const useLive =
    liveId != null &&
    liveMessages.length > 0 &&
    (storedId !== liveId || liveMessages.length >= storedMessages.length || isRunningAnswer(liveMessages));
  const messages = useLive ? liveMessages : storedMessages;
  const conversationId = useLive ? liveId : storedId;
  const mode = recordedMode(apiMode) || recordedMode(record && record.mode) || recordedMode(snapshot && snapshot.apiMode);
  return {
    version: WIKI_AI_VERSION,
    exportedAt: Number.isFinite(date.getTime()) ? date.toISOString() : null,
    timeZone: zone.timeZone,
    utcOffsetMinutes: zone.utcOffsetMinutes,
    locale: recordedLocale(locale),
    apiMode: mode,
    upstream: mode === 'agent' ? recordedUpstream(snapshot, record) : null,
    conversationId,
    turns: pairTurns(messages),
  };
}

export async function copyDebugExport(payload, clipboard) {
  let text = '';
  try {
    text = JSON.stringify(payload, null, 2);
  } catch {
    return 'failed';
  }
  const target = clipboard === undefined ? globalThis.navigator?.clipboard : clipboard;
  if (!target || typeof target.writeText !== 'function') {
    return 'failed';
  }
  try {
    await target.writeText(text);
    return 'copied';
  } catch {
    return 'failed';
  }
}

function recordedZone(date) {
  let timeZone = null;
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (typeof zone === 'string' && zone && zone.length <= 64 && !/[\r\n]/.test(zone)) {
      timeZone = zone;
    }
  } catch {
    timeZone = null;
  }
  const utcOffsetMinutes = Number.isFinite(date.getTime()) ? -date.getTimezoneOffset() : null;
  return {timeZone, utcOffsetMinutes};
}

function recordedLocale(locale) {
  if (typeof locale !== 'string') {
    return null;
  }
  const trimmed = locale.trim();
  if (!trimmed || trimmed.length > 35 || /[\r\n]/.test(trimmed)) {
    return null;
  }
  return trimmed;
}

function recordedMode(mode) {
  return API_MODES.has(mode) ? mode : null;
}

function recordedUpstream(snapshot, record) {
  const live = snapshot && (snapshot.upstream === 'real' || snapshot.upstream === 'mock') ? snapshot.upstream : null;
  if (live) {
    return live;
  }
  const stored = record && record.agentSession && record.agentSession.integration;
  if (stored && (stored.upstream === 'real' || stored.upstream === 'mock')) {
    return stored.upstream;
  }
  return null;
}

function repositoryMessages(repository) {
  const items = Array.isArray(repository?.messages) ? repository.messages : [];
  const messages = [];
  for (const item of items) {
    const message = item && item.message ? item.message : item;
    if (!message || (message.role !== 'user' && message.role !== 'assistant')) {
      continue;
    }
    if (typeof message.id !== 'string' || !message.id) {
      continue;
    }
    messages.push(message);
  }
  return messages;
}

function isRunningAnswer(messages) {
  const last = messages[messages.length - 1];
  return Boolean(last && last.role === 'assistant' && last.status && last.status.type === 'running');
}

function pairTurns(messages) {
  const turns = [];
  let pending = null;
  for (const message of messages) {
    if (message.role === 'user') {
      if (pending) {
        turns.push(pending);
      }
      pending = turnFromQuestion(message);
      continue;
    }
    if (!pending) {
      pending = emptyTurn();
    }
    turns.push(fillAnswer(pending, message));
    pending = null;
  }
  if (pending) {
    turns.push(pending);
  }
  return turns;
}

function emptyTurn() {
  return {
    question: null,
    answer: null,
    status: null,
    reason: null,
    error: null,
    turnId: null,
    attemptId: null,
    questionAt: null,
    answerAt: null,
    durationMs: null,
    sources: [],
  };
}

function turnFromQuestion(message) {
  return {
    ...emptyTurn(),
    question: recordedText(message.content),
    questionAt: recordedTime(message.createdAt),
  };
}

function fillAnswer(turn, message) {
  const status = recordedStatus(message.status);
  const turnIds = recordedTurn(message);
  const filled = {
    ...turn,
    answer: recordedText(message.content),
    status: status.status,
    reason: status.reason,
    error: recordedError(message.status),
    turnId: turnIds.turnId,
    attemptId: turnIds.attemptId,
    answerAt: recordedTime(message.createdAt),
    durationMs: recordedDuration(message.content),
    sources: recordedSources(message.content),
  };
  if (turnIds.model) {
    filled.model = turnIds.model;
  }
  return filled;
}

function recordedText(content) {
  if (typeof content === 'string') {
    return content;
  }
  if (!Array.isArray(content)) {
    return '';
  }
  return content
    .filter((part) => part && part.type === 'text' && typeof part.text === 'string')
    .map((part) => part.text)
    .join('\n\n');
}

function recordedTime(value) {
  if (value instanceof Date && Number.isFinite(value.getTime())) {
    return value.toISOString();
  }
  if (typeof value === 'number' && Number.isFinite(value)) {
    return new Date(value).toISOString();
  }
  if (typeof value === 'string' && value) {
    const parsed = Date.parse(value);
    if (Number.isFinite(parsed)) {
      return new Date(parsed).toISOString();
    }
  }
  return null;
}

function recordedStatus(status) {
  if (!status || typeof status !== 'object') {
    return {status: null, reason: null};
  }
  if (status.type === 'running' || status.type === 'requires-action') {
    return {status: status.type, reason: null};
  }
  if (status.type === 'complete') {
    return {
      status: 'complete',
      reason: status.reason === 'stop' || status.reason === 'unknown' ? status.reason : null,
    };
  }
  if (status.type === 'incomplete') {
    return {
      status: 'incomplete',
      reason: INCOMPLETE_REASONS.has(status.reason) ? status.reason : 'other',
    };
  }
  return {status: null, reason: null};
}

function recordedError(status) {
  if (!status || status.type !== 'incomplete') {
    return null;
  }
  const raw =
    typeof status.error === 'string'
      ? status.error
      : status.error && typeof status.error === 'object' && typeof status.error.message === 'string'
        ? status.error.message
        : '';
  if (!raw.trim()) {
    return null;
  }
  const text = toPublicErrorText(raw, 'The response did not finish.');
  return text || null;
}

function recordedTurn(message) {
  const turn = readTurn(message);
  if (!turn) {
    return {turnId: null, attemptId: null, model: null};
  }
  return {turnId: turn.turnId, attemptId: turn.attemptId, model: turn.model || null};
}

function recordedDuration(content) {
  if (!Array.isArray(content)) {
    return null;
  }
  const part = content.find((item) => item && item.type === 'data' && item.name === 'agent-progress');
  const started = part && part.data && typeof part.data.startedAt === 'number' ? part.data.startedAt : null;
  const finished = part && part.data && typeof part.data.finishedAt === 'number' ? part.data.finishedAt : null;
  if (started == null || finished == null) {
    return null;
  }
  const duration = finished - started;
  if (!Number.isFinite(duration) || duration < 0) {
    return null;
  }
  return duration;
}

function recordedSources(content) {
  if (!Array.isArray(content)) {
    return [];
  }
  const collected = [];
  for (const part of content) {
    if (!part || typeof part !== 'object') {
      continue;
    }
    if (part.type === 'source' && part.sourceType === 'url') {
      collected.push({url: part.url, title: part.title});
    }
    if (part.type === 'data' && part.name === 'wiki-agent-sources' && part.data && Array.isArray(part.data.sources)) {
      collected.push(...part.data.sources);
    }
  }
  return safeSources(collected).map(exportedSource);
}

function exportedSource(source) {
  if (source.kind === 'knowledge-base') {
    return {id: source.id, kind: 'knowledge-base', url: null};
  }
  const title = typeof source.title === 'string' && source.title.trim() && source.title.trim() !== source.url
    ? source.title.trim().slice(0, 300)
    : null;
  const next = {title, url: source.url};
  if (source.id) {
    next.id = source.id;
  }
  const publicTitle = projectedPublicTitle(source.publicTitle, source.url);
  if (publicTitle) {
    next.publicTitle = publicTitle;
  }
  return next;
}
