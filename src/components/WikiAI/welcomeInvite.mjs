import {STORAGE_KEY as CONVERSATION_STORAGE_KEY} from './storage/conversation.mjs';

export const WELCOME_INVITE_STORAGE_KEY = 'seeed-wiki-ai:welcome-invite:v1';
export const WELCOME_INVITE_DELAY_MS = 0;
export const WELCOME_INVITE_AUTO_HIDE_MS = 15000;
export const WELCOME_INVITE_IDLE_SUPPRESS_MS = 24 * 60 * 60 * 1000;
export const WELCOME_INVITE_DISMISS_SUPPRESS_MS = 7 * 24 * 60 * 60 * 1000;
export const WELCOME_INVITE_OPEN_SUPPRESS_MS = 30 * 24 * 60 * 60 * 1000;
export const WELCOME_INVITE_RECENT_CHAT_MS = 30 * 24 * 60 * 60 * 1000;
export const WELCOME_INVITE_EVENT = 'wiki-ai-welcome-invite';

const RECORD_VERSION = 1;

let memoryRecord = emptyRecord();
let pageMemory = emptyPageMemory();
let storageWritable = true;

function emptyRecord() {
  return {v: RECORD_VERSION, shownAt: 0, dismissedAt: 0, openedAt: 0};
}

function emptyPageMemory() {
  return {
    shown: false,
    dismissed: false,
    opened: false,
    active: false,
    hideLeftMs: WELCOME_INVITE_AUTO_HIDE_MS,
    hideTickAt: 0,
    hidePaused: true,
  };
}

function finiteTime(value) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0;
}

function notifyWelcomeInvite() {
  if (typeof window === 'undefined' || typeof window.dispatchEvent !== 'function') {
    return;
  }
  window.dispatchEvent(new Event(WELCOME_INVITE_EVENT));
}

export function defaultWelcomeInviteStorage() {
  try {
    if (typeof localStorage === 'undefined') {
      return null;
    }
    const probe = `${WELCOME_INVITE_STORAGE_KEY}:probe`;
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
    return localStorage;
  } catch {
    return null;
  }
}

export function parseWelcomeInviteRecord(raw) {
  if (raw == null || raw === '') {
    return emptyRecord();
  }
  let parsed;
  try {
    parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
  } catch {
    return emptyRecord();
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || parsed.v !== RECORD_VERSION) {
    return emptyRecord();
  }
  return {
    v: RECORD_VERSION,
    shownAt: finiteTime(parsed.shownAt),
    dismissedAt: finiteTime(parsed.dismissedAt),
    openedAt: finiteTime(parsed.openedAt),
  };
}

export function readWelcomeInviteRecord(storage = defaultWelcomeInviteStorage()) {
  if (!storage || storageWritable === false) {
    return {...memoryRecord};
  }
  try {
    const record = parseWelcomeInviteRecord(storage.getItem(WELCOME_INVITE_STORAGE_KEY));
    memoryRecord = record;
    return {...record};
  } catch {
    storageWritable = false;
    return {...memoryRecord};
  }
}

export function writeWelcomeInviteRecord(next, storage = defaultWelcomeInviteStorage()) {
  const record = parseWelcomeInviteRecord(next);
  memoryRecord = record;
  if (!storage) {
    notifyWelcomeInvite();
    return {ok: false, record};
  }
  try {
    storage.setItem(WELCOME_INVITE_STORAGE_KEY, JSON.stringify(record));
    storageWritable = true;
    notifyWelcomeInvite();
    return {ok: true, record};
  } catch {
    storageWritable = false;
    notifyWelcomeInvite();
    return {ok: false, record};
  }
}

export function clearWelcomeInviteRecord(storage = defaultWelcomeInviteStorage()) {
  memoryRecord = emptyRecord();
  pageMemory = emptyPageMemory();
  storageWritable = true;
  if (storage) {
    try {
      storage.removeItem(WELCOME_INVITE_STORAGE_KEY);
    } catch {
      // Ignore storage failures; in-memory state is already cleared.
    }
  }
  notifyWelcomeInvite();
  return emptyRecord();
}

export function resetWelcomeInviteRuntime() {
  memoryRecord = emptyRecord();
  pageMemory = emptyPageMemory();
  storageWritable = true;
}

export function readWelcomeInvitePageMemory() {
  return {...pageMemory};
}

export function createWelcomeInviteHoverFocusGuard() {
  let pointerInside = false;
  let focusInside = false;
  return {
    onPointerEnter() {
      pointerInside = true;
    },
    onPointerLeave() {
      pointerInside = false;
    },
    onFocusIn() {
      focusInside = true;
    },
    onFocusOut(focusStillInside) {
      if (!focusStillInside) {
        focusInside = false;
      }
    },
    interacting() {
      return pointerInside || focusInside;
    },
    canResume(pageVisible) {
      return pageVisible !== false && !pointerInside && !focusInside;
    },
    reset() {
      pointerInside = false;
      focusInside = false;
    },
  };
}

export function remainingWelcomeInviteHideMs(now = Date.now()) {
  if (!pageMemory.active) {
    return 0;
  }
  if (pageMemory.hidePaused || !pageMemory.hideTickAt) {
    return Math.max(0, pageMemory.hideLeftMs);
  }
  return Math.max(0, pageMemory.hideLeftMs - (now - pageMemory.hideTickAt));
}

export function beginWelcomeInviteDisplay(now = Date.now()) {
  if (pageMemory.active) {
    return remainingWelcomeInviteHideMs(now);
  }
  pageMemory = {
    ...pageMemory,
    shown: true,
    active: true,
    hideLeftMs: WELCOME_INVITE_AUTO_HIDE_MS,
    hideTickAt: now,
    hidePaused: false,
  };
  return pageMemory.hideLeftMs;
}

export function pauseWelcomeInviteDisplay(now = Date.now()) {
  if (!pageMemory.active) {
    return 0;
  }
  pageMemory = {
    ...pageMemory,
    hideLeftMs: remainingWelcomeInviteHideMs(now),
    hideTickAt: 0,
    hidePaused: true,
  };
  return pageMemory.hideLeftMs;
}

export function resumeWelcomeInviteDisplay(now = Date.now()) {
  if (!pageMemory.active) {
    return 0;
  }
  if (!pageMemory.hidePaused && pageMemory.hideTickAt) {
    return remainingWelcomeInviteHideMs(now);
  }
  pageMemory = {
    ...pageMemory,
    hidePaused: false,
    hideTickAt: now,
  };
  return pageMemory.hideLeftMs;
}

export function endWelcomeInviteDisplay() {
  pageMemory = {
    ...pageMemory,
    active: false,
    hideLeftMs: 0,
    hideTickAt: 0,
    hidePaused: true,
  };
}

export function canRestoreWelcomeInviteDisplay() {
  return pageMemory.active === true && pageMemory.opened !== true && pageMemory.dismissed !== true;
}

export function hasRecentWelcomeInviteChat(now = Date.now(), storage = defaultWelcomeInviteStorage()) {
  if (!storage) {
    return false;
  }
  let raw;
  try {
    raw = storage.getItem(CONVERSATION_STORAGE_KEY);
  } catch {
    return false;
  }
  if (raw == null || raw === '') {
    return false;
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return false;
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return false;
  }
  const messageCount = Array.isArray(parsed.messages) ? parsed.messages.length : 0;
  if (messageCount <= 0) {
    return false;
  }
  const updatedAt = finiteTime(parsed.updatedAt);
  if (!updatedAt) {
    return true;
  }
  return now - updatedAt < WELCOME_INVITE_RECENT_CHAT_MS;
}

export function isWelcomeInviteRemoteRestrictionActive(record = emptyRecord(), now = Date.now()) {
  return isWelcomeInviteSuppressed({
    record: {
      v: RECORD_VERSION,
      shownAt: 0,
      dismissedAt: record && record.dismissedAt,
      openedAt: record && record.openedAt,
    },
    now,
    recentChat: false,
    page: {shown: false, dismissed: false, opened: false},
  });
}

export function isWelcomeInviteSuppressed({
  record = emptyRecord(),
  now = Date.now(),
  recentChat = false,
  page = pageMemory,
} = {}) {
  if (page && (page.shown || page.dismissed || page.opened)) {
    return true;
  }
  if (recentChat) {
    return true;
  }
  const openedAt = finiteTime(record.openedAt);
  if (openedAt && now - openedAt < WELCOME_INVITE_OPEN_SUPPRESS_MS) {
    return true;
  }
  const dismissedAt = finiteTime(record.dismissedAt);
  if (dismissedAt && now - dismissedAt < WELCOME_INVITE_DISMISS_SUPPRESS_MS) {
    return true;
  }
  const shownAt = finiteTime(record.shownAt);
  if (shownAt && now - shownAt < WELCOME_INVITE_IDLE_SUPPRESS_MS) {
    return true;
  }
  return false;
}

export function isWelcomeInviteAvailabilityReady(availability, confirmed) {
  if (confirmed !== true) {
    return false;
  }
  if (!availability || availability.state !== 'open' || availability.enabled === false) {
    return false;
  }
  return !(Number(availability.waitSeconds) > 0);
}

export function isAvailabilityConfirmed(source) {
  const host = source || (typeof window !== 'undefined' ? window : null);
  if (!host) {
    return false;
  }
  const availability = host.__WIKI_AI_AVAILABILITY__;
  const checkedAt = host.__WIKI_AI_AVAILABILITY_AT__;
  if (!availability || typeof availability !== 'object') {
    return false;
  }
  if (availability.state !== 'open' && availability.state !== 'busy' && availability.state !== 'closed') {
    return false;
  }
  return Number.isFinite(checkedAt) && checkedAt > 0;
}

export function canOfferWelcomeInvite({
  availability,
  availabilityConfirmed,
  chatOpen = false,
  pageVisible = true,
} = {}) {
  if (chatOpen || pageVisible === false) {
    return false;
  }
  return isWelcomeInviteAvailabilityReady(availability, availabilityConfirmed);
}

function welcomeInviteRecordSuppressed(record, now) {
  const openedAt = finiteTime(record.openedAt);
  if (openedAt && now - openedAt < WELCOME_INVITE_OPEN_SUPPRESS_MS) {
    return true;
  }
  const dismissedAt = finiteTime(record.dismissedAt);
  if (dismissedAt && now - dismissedAt < WELCOME_INVITE_DISMISS_SUPPRESS_MS) {
    return true;
  }
  const shownAt = finiteTime(record.shownAt);
  return Boolean(shownAt && now - shownAt < WELCOME_INVITE_IDLE_SUPPRESS_MS);
}

export function markWelcomeInviteShown(now = Date.now(), storage = defaultWelcomeInviteStorage()) {
  beginWelcomeInviteDisplay(now);
  const current = readWelcomeInviteRecord(storage);
  if (welcomeInviteRecordSuppressed(current, now)) {
    notifyWelcomeInvite();
    return current;
  }
  return writeWelcomeInviteRecord({...current, shownAt: now}, storage).record;
}

export function markWelcomeInviteDismissed(now = Date.now(), storage = defaultWelcomeInviteStorage()) {
  pageMemory = {...pageMemory, shown: true, dismissed: true};
  endWelcomeInviteDisplay();
  const current = readWelcomeInviteRecord(storage);
  return writeWelcomeInviteRecord(
    {
      ...current,
      shownAt: current.shownAt || now,
      dismissedAt: now,
    },
    storage,
  ).record;
}

export function markWelcomeInviteOpened(now = Date.now(), storage = defaultWelcomeInviteStorage()) {
  pageMemory = {...pageMemory, opened: true};
  endWelcomeInviteDisplay();
  const current = readWelcomeInviteRecord(storage);
  return writeWelcomeInviteRecord(
    {
      ...current,
      openedAt: now,
    },
    storage,
  ).record;
}

export function welcomeInviteSuppressUntil(record, now = Date.now()) {
  const stamps = [];
  if (finiteTime(record.openedAt)) {
    stamps.push(record.openedAt + WELCOME_INVITE_OPEN_SUPPRESS_MS);
  }
  if (finiteTime(record.dismissedAt)) {
    stamps.push(record.dismissedAt + WELCOME_INVITE_DISMISS_SUPPRESS_MS);
  }
  if (finiteTime(record.shownAt)) {
    stamps.push(record.shownAt + WELCOME_INVITE_IDLE_SUPPRESS_MS);
  }
  const until = stamps.length ? Math.max(...stamps) : 0;
  return until > now ? until : 0;
}
