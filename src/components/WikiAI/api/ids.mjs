import {WikiAIRequestError} from './errors.mjs';

const PUBLIC_ID = /^[A-Za-z0-9_-]{1,80}$/;
const MODEL_PROFILES = new Set(['default', 'flash', 'pro']);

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

export function isModelProfile(value) {
  return typeof value === 'string' && MODEL_PROFILES.has(value);
}

export function confirmedResultModel(value) {
  return isModelProfile(value) ? value : null;
}

export function modelForThinking(thinkingEnabled) {
  return thinkingEnabled === true ? 'pro' : 'flash';
}

function storedPendingModel(pendingRetry) {
  if (!pendingRetry || typeof pendingRetry !== 'object' || Array.isArray(pendingRetry)) {
    return null;
  }
  if (!Object.prototype.hasOwnProperty.call(pendingRetry, 'model')) {
    return {model: 'default', legacy: true};
  }
  if (!isModelProfile(pendingRetry.model)) {
    return null;
  }
  return {model: pendingRetry.model, legacy: false};
}

export function resolveOutgoingTurn({pendingRetry, message, model} = {}) {
  const requested = isModelProfile(model) ? model : null;
  const sameQuestion =
    pendingRetry &&
    typeof pendingRetry.message === 'string' &&
    pendingRetry.message === message &&
    isPublicId(pendingRetry.turnId);
  if (sameQuestion) {
    const stored = storedPendingModel(pendingRetry);
    if (stored && stored.legacy && (requested === null || requested === 'default')) {
      return {turnId: pendingRetry.turnId, reused: true, model: 'default'};
    }
    if (stored && !stored.legacy && requested !== null && stored.model === requested) {
      return {turnId: pendingRetry.turnId, reused: true, model: stored.model};
    }
  }
  return {turnId: createTurnId(), reused: false, model: requested};
}

export function planAgentRequest({pendingRetry, message, thinkingEnabled} = {}) {
  const selected = modelForThinking(thinkingEnabled);
  const turn = resolveOutgoingTurn({pendingRetry, message, model: selected});
  const model = turn.reused && isModelProfile(turn.model) ? turn.model : selected;
  return {turnId: turn.turnId, reused: turn.reused, model};
}

export function pendingRetryForOutcome(outcome, {turnId, message, model} = {}) {
  if (outcome === 'done' || !isPublicId(turnId) || typeof message !== 'string' || !message.trim() || !isModelProfile(model)) {
    return null;
  }
  return {turnId, message, model};
}

export function canChangeThinking(running) {
  return running !== true;
}
