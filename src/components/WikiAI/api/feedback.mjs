import config from '../config.js';
import {isAbortError, toPublicErrorText, WikiAIRequestError} from './errors.mjs';
import {isPublicId} from './ids.mjs';
import {rememberVisitorResponse, visitorRequestOptions} from './visitorCredential.mjs';

export function decideFeedbackAction({confirmed = null, pending = false, choice} = {}) {
  if (pending) {
    return {send: false, reason: 'pending', rating: confirmed};
  }
  if (choice !== 'like' && choice !== 'dislike') {
    return {send: false, reason: 'invalid', rating: confirmed};
  }
  if (confirmed === choice) {
    return {send: false, reason: 'same', rating: confirmed};
  }
  return {send: true, reason: 'submit', rating: choice};
}

export function applyFeedbackResult({confirmed = null, ok = false, rating} = {}) {
  if (!ok || (rating !== 'like' && rating !== 'dislike')) {
    return {rating: confirmed, error: true};
  }
  return {rating, error: false};
}

export function initialDisplayedRating({cached = null, stored = null} = {}) {
  if (cached === 'like' || cached === 'dislike') {
    return cached;
  }
  if (stored === 'like' || stored === 'dislike') {
    return stored;
  }
  return null;
}

export function ratingFromServer(rating) {
  return rating === 'like' || rating === 'dislike' ? rating : null;
}

export function officialFeedbackState({complete = false, feedbackAvailable = false, feedbackWrite} = {}) {
  if (complete !== true || feedbackAvailable !== true) {
    return 'hidden';
  }
  if (feedbackWrite === false) {
    return 'disabled';
  }
  return 'ready';
}

export function createFeedbackCoordinator() {
  let epoch = 0;
  let loadSeq = 0;
  let submitSeq = 0;
  return {
    invalidate() {
      epoch += 1;
    },
    beginLoad() {
      loadSeq += 1;
      return {epoch, loadSeq, submitSeq};
    },
    loadCurrent(ticket) {
      return Boolean(ticket) && ticket.epoch === epoch && ticket.loadSeq === loadSeq && ticket.submitSeq === submitSeq;
    },
    beginSubmit() {
      submitSeq += 1;
      return {epoch, submitSeq};
    },
    submitCurrent(ticket) {
      return Boolean(ticket) && ticket.epoch === epoch && ticket.submitSeq === submitSeq;
    },
  };
}

export function isStaleFeedback(requestId, latestId) {
  return requestId !== latestId;
}

function assertAnswerIds(input) {
  if (!isPublicId(input.conversationId) || !isPublicId(input.turnId) || !isPublicId(input.attemptId)) {
    throw new WikiAIRequestError('The answer could not be identified.', {code: 'bad_id'});
  }
}

async function readJson(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function submitFeedback(input, {fetchImpl, url} = {}) {
  assertAnswerIds(input);
  if (input.rating !== 'like' && input.rating !== 'dislike') {
    throw new WikiAIRequestError('The rating is invalid.', {code: 'bad_rating'});
  }
  const body = {
    conversationId: input.conversationId,
    turnId: input.turnId,
    attemptId: input.attemptId,
    rating: input.rating,
  };
  const request = fetchImpl || globalThis.fetch;
  let response;
  try {
    const auth = visitorRequestOptions({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });
    response = await request(url || config.AGENT_FEEDBACK_URL, {
      method: 'POST',
      credentials: auth.credentials,
      headers: auth.headers,
      body: JSON.stringify(body),
    });
    rememberVisitorResponse(response);
  } catch (error) {
    if (isAbortError(error)) {
      throw error;
    }
    throw new WikiAIRequestError('The feedback could not be sent.', {code: 'proxy_unreachable'});
  }
  const payload = await readJson(response);
  if (!response || response.status !== 200 || !payload || (payload.rating !== 'like' && payload.rating !== 'dislike')) {
    const raw = payload?.error?.message || payload?.message;
    const errorCode = payload?.error?.code === 'agent_write_disabled' ? 'agent_write_disabled' : 'feedback_failed';
    const fallback =
      errorCode === 'agent_write_disabled'
        ? 'Likes and dislikes are not sent during this real Wiki Agent integration. Nothing was saved.'
        : 'The feedback could not be saved.';
    throw new WikiAIRequestError(toPublicErrorText(typeof raw === 'string' ? raw : '', fallback), {
      status: response ? response.status : 0,
      code: errorCode,
    });
  }
  return {rating: payload.rating};
}

export function parseAnswerActions(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return null;
  }
  const rating = payload.rating === 'like' || payload.rating === 'dislike' ? payload.rating : null;
  const support =
    payload.support && typeof payload.support === 'object' && !Array.isArray(payload.support) ? payload.support : null;
  return {
    rating,
    support,
    supportAvailable: payload.supportAvailable === true,
    feedbackAvailable: payload.feedbackAvailable === true,
  };
}

export async function loadAnswerActions(input, {fetchImpl, url} = {}) {
  assertAnswerIds(input);
  const endpoint = new URL(url || config.AGENT_ACTIONS_URL);
  endpoint.searchParams.set('conversationId', input.conversationId);
  endpoint.searchParams.set('turnId', input.turnId);
  endpoint.searchParams.set('attemptId', input.attemptId);
  const request = fetchImpl || globalThis.fetch;
  let response;
  try {
    const auth = visitorRequestOptions({Accept: 'application/json'});
    response = await request(endpoint.toString(), {
      method: 'GET',
      credentials: auth.credentials,
      headers: auth.headers,
    });
    rememberVisitorResponse(response);
  } catch (error) {
    if (isAbortError(error)) {
      throw error;
    }
    throw new WikiAIRequestError('The answer status could not be loaded.', {code: 'proxy_unreachable'});
  }
  const payload = await readJson(response);
  const parsed = response && response.status === 200 ? parseAnswerActions(payload) : null;
  if (!parsed) {
    throw new WikiAIRequestError('The answer status could not be loaded.', {
      status: response ? response.status : 0,
      code: 'actions_failed',
    });
  }
  return parsed;
}
