import config from '../config.js';

export const VISITOR_HEADER = 'X-Wiki-Ai-Visitor';
const STORAGE_KEY = 'seeed-wiki-ai:visitor:v1';
const TOKEN_PATTERN = /^wvv1\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}$/;

function storage() {
  try {
    if (typeof sessionStorage === 'undefined') {
      return null;
    }
    return sessionStorage;
  } catch {
    return null;
  }
}

export function isVisitorToken(value) {
  return typeof value === 'string' && value.length <= 1500 && TOKEN_PATTERN.test(value);
}

export function readVisitorToken() {
  if (!config.usesHeaderVisitor()) {
    return '';
  }
  const store = storage();
  if (!store) {
    return '';
  }
  try {
    const value = store.getItem(STORAGE_KEY);
    return isVisitorToken(value) ? value : '';
  } catch {
    return '';
  }
}

export function writeVisitorToken(token) {
  if (!isVisitorToken(token)) {
    return false;
  }
  const store = storage();
  if (!store) {
    return false;
  }
  try {
    store.setItem(STORAGE_KEY, token);
    return true;
  } catch {
    return false;
  }
}

export function clearVisitorToken() {
  const store = storage();
  if (!store) {
    return;
  }
  try {
    store.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage failures. The next request simply has no visitor credential.
  }
}

export function rememberVisitorResponse(response) {
  if (!config.usesHeaderVisitor() || !response || !response.headers || typeof response.headers.get !== 'function') {
    return;
  }
  const token = response.headers.get(VISITOR_HEADER);
  if (isVisitorToken(token)) {
    writeVisitorToken(token);
  }
}

export function visitorRequestOptions(headers = {}) {
  const next = {...headers};
  if (config.usesHeaderVisitor()) {
    const token = readVisitorToken();
    if (token) {
      next[VISITOR_HEADER] = token;
    }
    return {credentials: 'omit', headers: next};
  }
  return {credentials: 'include', headers: next};
}
