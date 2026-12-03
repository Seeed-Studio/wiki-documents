import {WikiAIRequestError} from './errors.mjs';

const PUBLIC_ID = /^[A-Za-z0-9_-]{1,80}$/;

export function isPublicId(value) {
  return typeof value === 'string' && PUBLIC_ID.test(value);
}

export function assertPublicId(value, code = 'bad_id') {
  if (!isPublicId(value)) {
    throw new WikiAIRequestError('The id is invalid.', {code});
  }
  return value;
}

export function createTurnId(cryptoApi = globalThis.crypto) {
  if (!cryptoApi || typeof cryptoApi.getRandomValues !== 'function') {
    throw new Error('A secure random generator is not available.');
  }
  const bytes = new Uint8Array(16);
  cryptoApi.getRandomValues(bytes);
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return `turn_${hex}`;
}

export function resolveOutgoingTurn({pendingRetry, message} = {}) {
  if (
    pendingRetry &&
    typeof pendingRetry.message === 'string' &&
    pendingRetry.message === message &&
    isPublicId(pendingRetry.turnId)
  ) {
    return {turnId: pendingRetry.turnId, reused: true};
  }
  return {turnId: createTurnId(), reused: false};
}
