import {toPublicErrorText} from '../api/errors.mjs';
import {isPublicId} from '../api/ids.mjs';
import {isSafeHttpUrl} from '../api/linkify.mjs';
import {normalizeQuota} from '../api/quota.mjs';
import {interruptProgress, sanitizeProgressData} from '../api/progress.mjs';
import {sanitizeAgentSession, sanitizeTurn} from '../api/sessionState.mjs';
import {projectedPublicTitle, safeSources} from '../api/snapshot.mjs';

export const STORAGE_KEY = 'seeed-wiki-ai:conversation:v1';
export const SCHEMA_VERSION = 1;
export const DEFAULT_MAX_CHARS = 1_200_000;

let activeConversationId = null;
let revision = 0;
let committedRevision = 0;

export function getActiveConversationId() {
  return activeConversationId;
}

export function bindConversation(conversationId) {
  activeConversationId = conversationId;
}

export function createConversationId() {
  const cryptoApi = globalThis.crypto;
  if (!cryptoApi || typeof cryptoApi.getRandomValues !== 'function') {
    throw new Error('A secure random generator is not available.');
  }
  const bytes = new Uint8Array(16);
  cryptoApi.getRandomValues(bytes);
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return `conv_${hex}`;
}

export function readThinkingEnabled(record) {
  return Boolean(record && record.thinkingEnabled === true);
}

export function setThinkingEnabled(enabled, storage = defaultStorage()) {
  const read = readConversation(storage);
  if (read.status !== 'saved') {
    return {ok: false, status: read.status, record: read.record};
  }
  if (read.record.conversationId !== activeConversationId) {
    return {ok: false, status: 'stale', record: read.record};
  }
  const record = {
    ...read.record,
    updatedAt: Date.now(),
  };
  if (enabled === true) {
    record.thinkingEnabled = true;
  } else {
    delete record.thinkingEnabled;
  }
  const written = commitRecord(record, claimRevision(), {storage});
  return {ok: written.ok, status: written.status, record};
}

export function createEmptyConversation(mode = 'mock') {
  const now = Date.now();
  return {
    schemaVersion: SCHEMA_VERSION,
    conversationId: createConversationId(),
    createdAt: now,
    updatedAt: now,
    mode: normalizeMode(mode),
    headId: null,
    messages: [],
  };
}

export function storageStatusKey(status) {
  switch (status) {
    case 'saved':
    case 'empty':
      return 'storage.saved';
    case 'unavailable':
      return 'storage.unavailable';
    case 'quota':
      return 'storage.quota';
    case 'too_large':
      return 'storage.tooLarge';
    case 'corrupt':
      return 'storage.corrupt';
    case 'unknown_version':
      return 'storage.unknownVersion';
    default:
      return 'storage.generic';
  }
}

export function storageStatusMessage(status) {
  switch (status) {
    case 'saved':
    case 'empty':
      return 'Conversation saved on this device.';
    case 'unavailable':
      return 'This browser cannot save the conversation on this device.';
    case 'quota':
      return 'The conversation could not be saved because browser storage is full.';
    case 'too_large':
      return 'The conversation is too large to save on this device.';
    case 'corrupt':
      return 'The saved conversation could not be read.';
    case 'unknown_version':
      return 'The saved conversation uses an unsupported format.';
    default:
      return 'The conversation could not be saved on this device.';
  }
}

export function readConversation(storage = defaultStorage()) {
  if (!storage) {
    return {status: 'unavailable', record: null};
  }
  let raw;
  try {
    raw = storage.getItem(STORAGE_KEY);
  } catch {
    return {status: 'unavailable', record: null};
  }
  return classifyStored(raw);
}

export function conversationMessageCount(storage = defaultStorage()) {
  const read = readConversation(storage);
  if (read.status !== 'saved') {
    return 0;
  }
  return read.record.messages.length;
}

export function ensureConversation(fallbackMode = 'mock', storage = defaultStorage()) {
  try {
    const read = readConversation(storage);
    if (read.status === 'saved') {
      bindConversation(read.record.conversationId);
      return {ok: true, status: 'saved', record: read.record};
    }
    const record = createEmptyConversation(fallbackMode);
    bindConversation(record.conversationId);
    if (read.status === 'empty') {
      const written = commitRecord(record, claimRevision(), {storage, force: true});
      return {ok: written.ok, status: written.ok ? 'saved' : written.status, record};
    }
    return {ok: false, status: read.status, record};
  } catch {
    return unavailableConversation(fallbackMode);
  }
}

export function adoptServerConversation({conversationId, expiresAt, integration, quota} = {}, storage = defaultStorage()) {
  if (!isPublicId(conversationId)) {
    return {ok: false, status: 'bad_conversation', record: null};
  }
  const now = Date.now();
  const record = {
    schemaVersion: SCHEMA_VERSION,
    conversationId,
    createdAt: now,
    updatedAt: now,
    mode: 'agent',
    headId: null,
    messages: [],
    agentSession: sanitizeAgentSession({
      status: 'active',
      expiresAt,
      server: true,
      pendingRetry: null,
      ratings: {},
      support: {},
      integration,
    }),
  };
  const normalizedQuota = normalizeQuota(quota);
  if (normalizedQuota) {
    record.quota = normalizedQuota;
  }
  const written = commitRecord(record, claimRevision(), {storage, force: true});
  if (!written.ok) {
    return {ok: false, status: written.status, record: null};
  }
  bindConversation(conversationId);
  return {ok: true, status: 'saved', record};
}

export function replaceConversation(mode = 'mock', storage = defaultStorage()) {
  try {
    const record = createEmptyConversation(mode);
    bindConversation(record.conversationId);
    const written = commitRecord(record, claimRevision(), {storage, force: true});
    return {ok: written.ok, status: written.ok ? 'saved' : written.status, record};
  } catch {
    return unavailableConversation(mode);
  }
}

export function updateConversationMode(mode, storage = defaultStorage()) {
  const read = readConversation(storage);
  if (read.status !== 'saved') {
    return {ok: false, status: read.status, record: read.record};
  }
  if (read.record.conversationId !== activeConversationId) {
    return {ok: false, status: 'stale', record: read.record};
  }
  if (read.record.messages.length > 0) {
    return {ok: false, status: 'needs_reset', record: read.record};
  }
  const record = {
    ...read.record,
    mode: normalizeMode(mode),
    updatedAt: Date.now(),
  };
  const written = commitRecord(record, claimRevision(), {storage});
  return {ok: written.ok, status: written.status, record};
}

export function buildStoredRecord({conversationId, mode, repository, createdAt}) {
  const readMessages = sanitizeRepository(repository);
  return {
    schemaVersion: SCHEMA_VERSION,
    conversationId,
    createdAt: createdAt || Date.now(),
    updatedAt: Date.now(),
    mode: normalizeMode(mode),
    headId: readMessages.headId,
    messages: readMessages.messages,
  };
}

export function saveSnapshot({
  conversationId,
  mode,
  repository,
  storage = defaultStorage(),
  claimedRevision,
  maxChars,
  agentSession,
  quota,
  thinkingEnabled,
}) {
  if (!conversationId || conversationId !== activeConversationId) {
    return {ok: false, status: 'stale', skipped: true};
  }
  const existing = readConversation(storage);
  if (existing.status === 'saved' && existing.record.conversationId !== conversationId) {
    return {ok: false, status: 'stale', skipped: true};
  }
  const record = buildStoredRecord({
    conversationId,
    mode: mode || (existing.status === 'saved' ? existing.record.mode : 'mock'),
    repository,
    createdAt: existing.status === 'saved' ? existing.record.createdAt : Date.now(),
  });
  if (record.mode === 'agent') {
    const incoming = agentSession === undefined ? existing.record?.agentSession : agentSession;
    record.agentSession = sanitizeAgentSession(incoming) || sanitizeAgentSession({status: 'active', server: false});
  }
  const quotaInput = quota === undefined ? existing.record?.quota : quota;
  const normalizedQuota = normalizeQuota(quotaInput);
  if (normalizedQuota) {
    record.quota = normalizedQuota;
  }
  const keepThinking =
    thinkingEnabled === undefined
      ? existing.status === 'saved' && existing.record.thinkingEnabled === true
      : thinkingEnabled === true;
  if (keepThinking) {
    record.thinkingEnabled = true;
  }
  if (
    record.messages.length === 0 &&
    existing.status === 'saved' &&
    existing.record.conversationId === conversationId &&
    existing.record.messages.length > 0
  ) {
    if (thinkingEnabled !== undefined && (thinkingEnabled === true) !== (existing.record.thinkingEnabled === true)) {
      return setThinkingEnabled(thinkingEnabled === true, storage);
    }
    return {ok: true, status: 'saved', skipped: true};
  }
  return commitRecord(record, claimedRevision || claimRevision(), {
    storage,
    allowUnreadable: true,
    maxChars,
  });
}

export function upsertStoredMessage({conversationId, mode, item, storage = defaultStorage()}) {
  if (!conversationId || conversationId !== activeConversationId) {
    return {ok: false, status: 'stale', skipped: true};
  }
  const existing = readConversation(storage);
  if (existing.status === 'saved' && existing.record.conversationId !== conversationId) {
    return {ok: false, status: 'stale', skipped: true};
  }
  const sanitized = sanitizeItem(item);
  if (!sanitized) {
    return {ok: false, status: 'saved', skipped: true};
  }
  const base =
    existing.status === 'saved'
      ? existing.record
      : {
          schemaVersion: SCHEMA_VERSION,
          conversationId,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          mode: normalizeMode(mode),
          headId: null,
          messages: [],
        };
  const messages = base.messages.slice();
  const index = messages.findIndex((entry) => entry.message.id === sanitized.message.id);
  if (index === -1) {
    messages.push(sanitized);
  } else {
    messages[index] = sanitized;
  }
  const isTail = !base.headId || sanitized.parentId === base.headId || index === -1 || index === messages.length - 1;
  const record = {
    ...base,
    conversationId,
    mode: normalizeMode(mode || base.mode),
    updatedAt: Date.now(),
    headId: isTail ? sanitized.message.id : base.headId,
    messages,
  };
  return commitRecord(record, claimRevision(), {storage, allowUnreadable: true});
}

export function deleteStoredMessages({conversationId, ids, storage = defaultStorage()}) {
  if (!conversationId || conversationId !== activeConversationId) {
    return {ok: false, status: 'stale', skipped: true};
  }
  const existing = readConversation(storage);
  if (existing.status !== 'saved' || existing.record.conversationId !== conversationId) {
    return {
      ok: false,
      status: existing.status === 'saved' ? 'stale' : existing.status,
      skipped: true,
    };
  }
  const drop = new Set(ids);
  const messages = existing.record.messages.filter((entry) => !drop.has(entry.message.id));
  const record = {
    ...existing.record,
    updatedAt: Date.now(),
    messages,
    headId: messages.length ? messages[messages.length - 1].message.id : null,
  };
  return commitRecord(record, claimRevision(), {storage});
}

export function toRuntimeRepository(record, now = Date.now()) {
  const messages = [];
  for (const item of record.messages) {
    const message = reviveMessage(item.message, now);
    if (!message) {
      continue;
    }
    messages.push({
      parentId: item.parentId ?? null,
      message,
    });
  }
  const headId = messages.some((item) => item.message.id === record.headId)
    ? record.headId
    : messages.length
      ? messages[messages.length - 1].message.id
      : null;
  return {headId, messages};
}

export function commitRecord(record, claimedRevision, options = {}) {
  if (claimedRevision < committedRevision) {
    return {ok: true, status: 'saved', skipped: true};
  }
  const storage = options.storage || defaultStorage();
  if (!storage) {
    return {ok: false, status: 'unavailable'};
  }
  if (!options.force && record.conversationId !== activeConversationId) {
    return {ok: false, status: 'stale', skipped: true};
  }
  let existingKind = 'empty';
  try {
    const classified = classifyStored(storage.getItem(STORAGE_KEY));
    existingKind = classified.status;
    if (
      !options.force &&
      classified.status === 'saved' &&
      classified.record.conversationId !== record.conversationId
    ) {
      return {ok: false, status: 'stale', skipped: true};
    }
    if (!options.force && classified.status === 'unknown_version') {
      return {ok: false, status: 'unknown_version'};
    }
    if (!options.force && classified.status === 'corrupt' && !options.allowUnreadable) {
      return {ok: false, status: 'corrupt'};
    }
  } catch {
    return {ok: false, status: 'unavailable'};
  }
  const storedRecord = publicRecord(record);
  let json;
  try {
    json = JSON.stringify(storedRecord);
  } catch {
    return {ok: false, status: 'unavailable'};
  }
  const maxChars = options.maxChars || DEFAULT_MAX_CHARS;
  if (json.length > maxChars) {
    return {ok: false, status: 'too_large'};
  }
  if (!options.force && record.conversationId !== activeConversationId) {
    return {ok: false, status: 'stale', skipped: true};
  }
  try {
    storage.setItem(STORAGE_KEY, json);
    record.agentSession = storedRecord.agentSession;
    record.quota = storedRecord.quota;
  } catch (error) {
    return {ok: false, status: isQuotaError(error) ? 'quota' : 'unavailable'};
  }
  if (claimedRevision >= committedRevision) {
    committedRevision = claimedRevision;
  }
  return {ok: true, status: 'saved', replaced: existingKind};
}

export function createCoalescedSaver({write, delay = 400, schedule = setTimeout, cancel = clearTimeout}) {
  let timer = null;
  let latest = null;
  const runLatest = () => {
    const pending = latest;
    latest = null;
    if (!pending) {
      return null;
    }
    return write(pending.record, pending.revision);
  };
  return {
    save(record, {immediate = false} = {}) {
      const claimedRevision = claimRevision();
      if (immediate) {
        if (timer) {
          cancel(timer);
          timer = null;
        }
        const pending = latest;
        latest = null;
        const written = write(record, claimedRevision);
        if (written && written.skipped && pending) {
          return write(pending.record, pending.revision);
        }
        return written;
      }
      latest = {record, revision: claimedRevision};
      if (!timer) {
        timer = schedule(() => {
          timer = null;
          runLatest();
        }, delay);
      }
      return {ok: true, status: 'scheduled'};
    },
    flush() {
      if (timer) {
        cancel(timer);
        timer = null;
      }
      return runLatest();
    },
  };
}

export function claimRevision() {
  revision += 1;
  return revision;
}

function classifyStored(raw) {
  if (raw == null || raw === '') {
    return {status: 'empty', record: null};
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return {status: 'corrupt', record: null};
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {status: 'corrupt', record: null};
  }
  if (parsed.schemaVersion !== SCHEMA_VERSION) {
    return {status: 'unknown_version', record: null};
  }
  if (!isValidRecord(parsed)) {
    return {status: 'corrupt', record: null};
  }
  return {status: 'saved', record: parsed};
}

function isValidRecord(value) {
  return (
    isPublicId(value.conversationId) &&
    Number.isFinite(value.createdAt) &&
    Number.isFinite(value.updatedAt) &&
    (value.mode === 'mock' || value.mode === 'real' || value.mode === 'agent') &&
    (value.headId === null || typeof value.headId === 'string') &&
    Array.isArray(value.messages)
  );
}

function sanitizeRepository(repository) {
  const messages = [];
  const items = Array.isArray(repository?.messages) ? repository.messages : [];
  for (const item of items) {
    const sanitized = sanitizeItem(item);
    if (sanitized) {
      messages.push(sanitized);
    }
  }
  const headId =
    typeof repository?.headId === 'string' && messages.some((item) => item.message.id === repository.headId)
      ? repository.headId
      : messages.length
        ? messages[messages.length - 1].message.id
        : null;
  return {headId, messages};
}

function sanitizeItem(item) {
  const message = sanitizeMessage(item?.message || item);
  if (!message) {
    return null;
  }
  return {
    parentId: typeof item?.parentId === 'string' ? item.parentId : null,
    message,
  };
}

function sanitizeMessage(message) {
  if (!message || (message.role !== 'user' && message.role !== 'assistant')) {
    return null;
  }
  if (typeof message.id !== 'string' || !message.id) {
    return null;
  }
  const content = sanitizeContent(message.content);
  const stored = {
    id: message.id,
    role: message.role,
    createdAt: timeValue(message.createdAt),
    content,
  };
  if (message.role === 'assistant') {
    stored.status = sanitizeStatus(message.status);
    if (message.wikiAiOutcome === 'interrupted' || message.metadata?.custom?.wikiAiOutcome === 'interrupted') {
      stored.wikiAiOutcome = 'interrupted';
    }
  }
  return stored;
}

function sanitizeContent(content) {
  if (typeof content === 'string') {
    return content ? [{type: 'text', id: 'text', text: content}] : [];
  }
  if (!Array.isArray(content)) {
    return [];
  }
  const parts = [];
  for (const part of content) {
    const sanitized = sanitizePart(part);
    if (sanitized) {
      parts.push(sanitized);
    }
  }
  return parts;
}

function sanitizePart(part) {
  if (!part || typeof part !== 'object') {
    return null;
  }
  if (part.type === 'text' && typeof part.text === 'string') {
    return {type: 'text', id: typeof part.id === 'string' && part.id ? part.id : 'text', text: part.text};
  }
  if (part.type === 'source' && part.sourceType === 'url' && isSafeHttpUrl(part.url)) {
    return {
      type: 'source',
      sourceType: 'url',
      id: typeof part.id === 'string' && part.id ? part.id : 'source',
      url: part.url,
      ...(typeof part.title === 'string' && part.title.trim() ? {title: part.title.trim().slice(0, 300)} : {}),
    };
  }
  if (part.type === 'data' && part.name === 'wiki-agent-sources') {
    const sources = safeSources(part.data && part.data.sources).map(storedAgentSource);
    if (sources.length === 0) {
      return null;
    }
    return {
      type: 'data',
      id: 'wiki-agent-sources',
      name: 'wiki-agent-sources',
      data: {sources},
    };
  }
  if (part.type === 'data' && part.name === 'wiki-agent-turn') {
    const turn = sanitizeTurn(part.data);
    if (!turn) {
      return null;
    }
    return {
      type: 'data',
      id: 'wiki-agent-turn',
      name: 'wiki-agent-turn',
      data: turn,
    };
  }
  if (part.type === 'data' && part.name === 'agent-progress') {
    return {
      type: 'data',
      id: 'agent-progress',
      name: 'agent-progress',
      data: sanitizeProgressData(part.data),
    };
  }
  return null;
}

function storedAgentSource(source) {
  if (source.kind === 'knowledge-base') {
    return {id: source.id, kind: 'knowledge-base', url: null};
  }
  const stored = {url: source.url};
  if (source.id) {
    stored.id = source.id;
  }
  if (typeof source.title === 'string' && source.title.trim() && source.title.trim() !== source.url) {
    stored.title = source.title.trim().slice(0, 300);
  }
  const publicTitle = projectedPublicTitle(source.publicTitle, source.url);
  if (publicTitle) {
    stored.publicTitle = publicTitle;
  }
  return stored;
}

function sanitizeStatus(status) {
  if (!status || typeof status !== 'object') {
    return {type: 'complete', reason: 'unknown'};
  }
  if (status.type === 'running' || status.type === 'requires-action') {
    return {type: 'running'};
  }
  if (status.type === 'incomplete') {
    const reason = ['cancelled', 'tool-calls', 'length', 'content-filter', 'other', 'error'].includes(status.reason)
      ? status.reason
      : 'other';
    const error = statusErrorText(status.error);
    return error ? {type: 'incomplete', reason, error} : {type: 'incomplete', reason};
  }
  if (status.type === 'complete') {
    return {type: 'complete', reason: status.reason === 'stop' ? 'stop' : 'unknown'};
  }
  return {type: 'complete', reason: 'unknown'};
}

function statusErrorText(error) {
  const raw =
    typeof error === 'string'
      ? error
      : error && typeof error === 'object' && typeof error.message === 'string'
        ? error.message
        : '';
  return toPublicErrorText(raw, '').slice(0, 500);
}

function reviveMessage(message, now) {
  const stored = sanitizeMessage(message);
  if (!stored) {
    return null;
  }
  const metadata = {
    custom: {},
    unstable_state: null,
    unstable_annotations: [],
    unstable_data: [],
    steps: [],
  };
  const revived = {
    id: stored.id,
    role: stored.role,
    createdAt: new Date(timeValue(stored.createdAt)),
    content: stored.content,
    metadata,
  };
  if (stored.role === 'user') {
    revived.attachments = [];
    return revived;
  }
  let status = stored.status;
  let content = stored.content;
  if (!status || status.type === 'running' || stored.wikiAiOutcome === 'interrupted') {
    status = {type: 'incomplete', reason: 'other'};
    metadata.custom = {wikiAiOutcome: 'interrupted'};
    content = content.map((part) =>
      part.type === 'data' && part.name === 'agent-progress'
        ? {...part, data: interruptProgress(part.data, now)}
        : part,
    );
  }
  revived.status = status;
  revived.content = content;
  return revived;
}

function normalizeMode(mode) {
  if (mode === 'real' || mode === 'agent') {
    return mode;
  }
  return 'mock';
}

function publicRecord(record) {
  const next = {
    schemaVersion: record.schemaVersion,
    conversationId: record.conversationId,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    mode: normalizeMode(record.mode),
    headId: record.headId,
    messages: record.messages,
  };
  if (next.mode === 'agent') {
    next.agentSession = sanitizeAgentSession(record.agentSession) || sanitizeAgentSession({status: 'active', server: false});
  }
  const quota = normalizeQuota(record.quota);
  if (quota) {
    next.quota = quota;
  }
  if (record.thinkingEnabled === true) {
    next.thinkingEnabled = true;
  }
  return next;
}

function timeValue(value) {
  if (value instanceof Date && Number.isFinite(value.getTime())) {
    return value.getTime();
  }
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === 'string') {
    const parsed = Date.parse(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return Date.now();
}

function unavailableConversation(mode) {
  const now = Date.now();
  const record = {
    schemaVersion: SCHEMA_VERSION,
    conversationId: `conv_local_${now}`,
    createdAt: now,
    updatedAt: now,
    mode: normalizeMode(mode),
    headId: null,
    messages: [],
  };
  bindConversation(record.conversationId);
  return {ok: false, status: 'unavailable', record};
}

function defaultStorage() {
  try {
    if (typeof localStorage === 'undefined') {
      return null;
    }
    return localStorage;
  } catch {
    return null;
  }
}

function isQuotaError(error) {
  if (!error) {
    return false;
  }
  return error.name === 'QuotaExceededError' || error.code === 22 || error.code === 1014;
}
