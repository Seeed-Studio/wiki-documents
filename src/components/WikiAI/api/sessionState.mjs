import {isModelProfile, isPublicId} from './ids.mjs';

const RECEIPT_STATUS = new Set(['created', 'submitting', 'retryable', 'needs_review']);

export function normalizeIntegration(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || value.upstream !== 'real') {
    return {upstream: 'mock', feedbackWrite: true, supportWrite: true};
  }
  return {
    upstream: 'real',
    feedbackWrite: value.feedbackWrite === true,
    supportWrite: value.supportWrite === true,
  };
}

export function sanitizeTurn(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return null;
  }
  if (!isPublicId(value.conversationId) || !isPublicId(value.turnId) || !isPublicId(value.attemptId)) {
    return null;
  }
  const rating = value.rating === 'like' || value.rating === 'dislike' ? value.rating : null;
  const turn = {
    conversationId: value.conversationId,
    turnId: value.turnId,
    attemptId: value.attemptId,
    feedbackAvailable: value.feedbackAvailable === true,
    supportAvailable: value.supportAvailable === true,
    rating,
  };
  if (isModelProfile(value.model)) {
    turn.model = value.model;
  }
  return turn;
}

export function readTurn(message) {
  const content = message && message.content;
  if (!Array.isArray(content)) {
    return null;
  }
  const part = content.find((item) => item && item.type === 'data' && item.name === 'wiki-agent-turn');
  return sanitizeTurn(part && part.data);
}

function sanitizePending(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return null;
  }
  if (!isPublicId(value.turnId) || typeof value.message !== 'string') {
    return null;
  }
  const message = value.message.trim();
  if (!message || message.length > 12000) {
    return null;
  }
  const pending = {turnId: value.turnId, message};
  if (Object.prototype.hasOwnProperty.call(value, 'model')) {
    if (!isModelProfile(value.model)) {
      return null;
    }
    pending.model = value.model;
  }
  return pending;
}

function sanitizeRatings(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }
  const ratings = {};
  for (const [attemptId, rating] of Object.entries(value)) {
    if (!isPublicId(attemptId)) {
      continue;
    }
    if (rating === 'like' || rating === 'dislike') {
      ratings[attemptId] = rating;
    }
  }
  return ratings;
}

function supportLabel(value, max) {
  if (typeof value !== 'string' || !value || value.includes('@')) {
    return '';
  }
  return value.slice(0, max);
}

function supportMode(value) {
  if (typeof value !== 'string') {
    return '';
  }
  const mode = value.trim();
  if (!mode || mode.length > 32 || /[^A-Za-z0-9_-]/.test(mode)) {
    return '';
  }
  return mode;
}

function sanitizeReceipt(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || !RECEIPT_STATUS.has(value.status)) {
    return null;
  }
  const ticketNumber = supportLabel(value.ticketNumber, 40);
  const ticketId = supportLabel(value.ticketId, 80);
  const receipt = {
    reference: supportLabel(value.reference, 80),
    status: value.status,
    ticketNumber: ticketNumber || null,
    ticketId: ticketId || null,
  };
  const mode = supportMode(value.mode);
  if (mode) {
    receipt.mode = mode;
  }
  return receipt;
}

function sanitizeSupportMap(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }
  const support = {};
  for (const [attemptId, receipt] of Object.entries(value)) {
    if (!isPublicId(attemptId)) {
      continue;
    }
    const clean = sanitizeReceipt(receipt);
    if (clean) {
      support[attemptId] = clean;
    }
  }
  return support;
}

export function sanitizeAgentSession(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return null;
  }
  const status = value.status === 'missing' || value.status === 'expired' ? value.status : 'active';
  const expiresAt = typeof value.expiresAt === 'string' ? value.expiresAt.slice(0, 80) : '';
  return {
    status,
    expiresAt,
    server: value.server === true,
    pendingRetry: sanitizePending(value.pendingRetry),
    ratings: sanitizeRatings(value.ratings),
    support: sanitizeSupportMap(value.support),
    integration: normalizeIntegration(value.integration),
  };
}
