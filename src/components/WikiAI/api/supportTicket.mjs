import config from '../config.js';
import {isAbortError, WikiAIRequestError} from './errors.mjs';
import {isValidSupportEmail} from './support.mjs';
import {isPublicId} from './ids.mjs';
import {readTurn} from './sessionState.mjs';
import {rememberVisitorResponse, visitorRequestOptions} from './visitorCredential.mjs';

export const SUPPORT_POLL_INTERVAL_MS = 2000;
export const SUPPORT_POLL_DEADLINE_MS = 30000;

const RECEIPT_STATUS = new Set(['created', 'submitting', 'retryable', 'needs_review']);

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

export function isRealSupportReceipt(receipt) {
  return Boolean(receipt && typeof receipt.mode === 'string' && receipt.mode && receipt.mode.toLowerCase() !== 'simulated');
}

export function supportCopyIsReal(receipt, realWrites) {
  if (receipt && typeof receipt.mode === 'string' && receipt.mode.toLowerCase() === 'simulated') {
    return false;
  }
  return isRealSupportReceipt(receipt) || realWrites === true;
}

export function showsRealTicketNumber(receipt, realWrites) {
  return Boolean(
    supportCopyIsReal(receipt, realWrites) &&
      receipt &&
      receipt.status === 'created' &&
      typeof receipt.ticketNumber === 'string' &&
      receipt.ticketNumber,
  );
}

export function canSendSupportRequest({mode, available, supportWrite} = {}) {
  if (mode !== 'agent') {
    return true;
  }
  return available === true && supportWrite === true;
}

export function supportBannerKey({disabled, upstream, supportWrite} = {}) {
  if (disabled) {
    return 'support.writeDisabled';
  }
  if (upstream === 'real' && supportWrite === true) {
    return 'support.realBanner';
  }
  return 'support.simulated';
}

export function supportStatusKey(phase, receipt, realWrites) {
  const real = supportCopyIsReal(receipt, realWrites);
  if (phase === 'created') {
    if (real) {
      return receipt && receipt.ticketNumber ? 'support.realCreated' : 'support.realCreatedNoNumber';
    }
    return receipt && receipt.ticketNumber ? 'support.created' : 'support.createdNoNumber';
  }
  if (phase === 'submitting') {
    return real ? 'support.realSubmitting' : 'support.submitting';
  }
  if (phase === 'retryable') {
    return real ? 'support.realRetryable' : 'support.retryable';
  }
  if (phase === 'needs_review') {
    return real ? 'support.realNeedsReview' : 'support.needsReview';
  }
  return '';
}

export function officialSupportTarget(messages) {
  if (!Array.isArray(messages)) {
    return {available: false, reason: 'none', turn: null};
  }
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (!message || message.role !== 'assistant') {
      continue;
    }
    if (message.status?.type !== 'complete') {
      continue;
    }
    const turn = readTurn(message);
    if (!turn || turn.supportAvailable !== true) {
      return {available: false, reason: 'unavailable', turn};
    }
    return {available: true, reason: 'ready', turn};
  }
  return {available: false, reason: 'none', turn: null};
}

export function shouldShowSupportEmailNotice({enabled, real, phase} = {}) {
  return enabled === true && real === true && phase === 'created';
}

export function shouldShowSupportFollowUp({phase, receipt, realWrites} = {}) {
  return phase === 'created' && receipt?.status === 'created' && supportCopyIsReal(receipt, realWrites);
}

export function canSubmitOfficialSupport({email, name, note} = {}) {
  if (!isValidSupportEmail(email)) {
    return false;
  }
  const nameText = typeof name === 'string' ? name.trim() : '';
  const noteText = typeof note === 'string' ? note.trim() : '';
  return nameText.length <= 100 && noteText.length <= 2000;
}

export function buildSupportBody({conversationId, turnId, attemptId, email, name, note} = {}) {
  if (!canSubmitOfficialSupport({email, name, note})) {
    return {ok: false, reason: 'invalid', body: null};
  }
  if (!isPublicId(conversationId) || !isPublicId(turnId) || !isPublicId(attemptId)) {
    return {ok: false, reason: 'invalid', body: null};
  }
  const body = {
    conversationId,
    turnId,
    attemptId,
    email: email.trim(),
  };
  const nameText = typeof name === 'string' ? name.trim() : '';
  const noteText = typeof note === 'string' ? note.trim() : '';
  if (nameText) {
    body.name = nameText;
  }
  if (noteText) {
    body.note = noteText;
  }
  return {ok: true, reason: 'ready', body};
}

export function sanitizeSupportReceipt(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload) || !RECEIPT_STATUS.has(payload.status)) {
    return null;
  }
  const ticketId = supportLabel(payload.ticketId, 80);
  const ticketNumber = supportLabel(payload.ticketNumber, 40);
  const receipt = {
    reference: supportLabel(payload.reference, 80),
    status: payload.status,
    ticketId: ticketId || null,
    ticketNumber: ticketNumber || null,
  };
  const mode = supportMode(payload.mode);
  if (mode) {
    receipt.mode = mode;
  }
  return receipt;
}

function supportErrorCode(payload) {
  if (payload && payload.error && typeof payload.error.code === 'string') {
    return payload.error.code;
  }
  return payload && typeof payload.code === 'string' ? payload.code : '';
}

export function interpretSupportHttp(status, body) {
  const payload = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
  const code = supportErrorCode(payload);
  if (code === 'agent_write_disabled') {
    return {kind: 'write_disabled', simulated: false, receipt: null, sent: false, quotaExhausted: false};
  }
  if (code === 'session_unavailable') {
    return {kind: 'session_unavailable', simulated: false, receipt: null, sent: false, quotaExhausted: false};
  }
  const reason = typeof payload.reason === 'string' ? payload.reason : '';
  const receipt = sanitizeSupportReceipt(payload.receipt || payload);
  const simulated = !isRealSupportReceipt(receipt);
  if (reason === 'summary_unavailable') {
    return {kind: 'summary_unavailable', simulated, receipt, sent: false, quotaExhausted: false};
  }
  if (status === 409) {
    return {kind: 'conflict', simulated: true, receipt: null, sent: false, quotaExhausted: false};
  }
  if (status === 429) {
    return {kind: 'busy', simulated: true, receipt: null, sent: false, quotaExhausted: false};
  }
  if (status === 200 && receipt?.status === 'created') {
    return {kind: 'created', simulated, receipt, sent: false, quotaExhausted: false};
  }
  if (receipt?.status === 'needs_review' && (status === 200 || status === 503 || status >= 500)) {
    return {kind: 'needs_review', simulated, receipt, sent: false, quotaExhausted: false};
  }
  if (receipt?.status === 'submitting' && (status === 202 || status === 200 || (status >= 500 && status !== 503))) {
    return {kind: 'submitting', simulated, receipt, sent: false, quotaExhausted: false};
  }
  if (status === 202) {
    return {kind: 'submitting', simulated, receipt, sent: false, quotaExhausted: false};
  }
  if (receipt?.status === 'retryable' && status >= 500 && status !== 503) {
    return {kind: 'retryable', simulated, receipt, sent: false, quotaExhausted: false};
  }
  if (status === 503 && receipt) {
    return {kind: 'retryable', simulated, receipt, sent: false, quotaExhausted: false};
  }
  if (receipt?.status === 'created' && status >= 500) {
    return {kind: 'needs_review', simulated, receipt, sent: false, quotaExhausted: false};
  }
  const uncertain = status === 504 || code === 'agent_upstream_timeout' || code === 'agent_upstream_unreachable';
  return {kind: 'failed', simulated: true, receipt: null, sent: false, quotaExhausted: false, uncertain};
}

export function viewFromSupport(support) {
  if (!support || typeof support !== 'object') {
    return null;
  }
  if (support.reason === 'summary_unavailable') {
    return interpretSupportHttp(503, support);
  }
  if (support.status === 'created') {
    return interpretSupportHttp(200, support);
  }
  if (support.status === 'needs_review') {
    return interpretSupportHttp(200, support);
  }
  if (support.status === 'submitting') {
    return interpretSupportHttp(202, support);
  }
  if (support.status === 'retryable') {
    return interpretSupportHttp(503, support);
  }
  return null;
}

export function chooseSupportView(submitted, actions) {
  const recovered = actions ? viewFromSupport(actions.support) : null;
  if (recovered) {
    return recovered;
  }
  if (submitted && submitted.uncertain === true) {
    return {
      kind: 'submitting',
      simulated: false,
      receipt: null,
      sent: false,
      quotaExhausted: false,
      uncertain: true,
    };
  }
  return submitted;
}

export function shouldContinueSupportPoll({startedAt, now, status, closed} = {}) {
  if (closed || status !== 'submitting') {
    return false;
  }
  if (!Number.isFinite(startedAt) || !Number.isFinite(now)) {
    return false;
  }
  return now - startedAt < SUPPORT_POLL_DEADLINE_MS;
}

export function describeLocalSupportPreview({email, name, note} = {}) {
  if (!canSubmitOfficialSupport({email, name, note})) {
    return {ok: false, sent: false, kind: 'invalid', simulated: true};
  }
  return {ok: true, sent: false, kind: 'preview', simulated: true};
}

export async function submitOfficialSupport(input, {fetchImpl, url} = {}) {
  const built = buildSupportBody(input);
  if (!built.ok) {
    return {kind: 'invalid', simulated: true, receipt: null, sent: false, quotaExhausted: false};
  }
  const request = fetchImpl || globalThis.fetch;
  let response;
  try {
    const auth = visitorRequestOptions({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });
    response = await request(url || config.AGENT_SUPPORT_URL, {
      method: 'POST',
      credentials: auth.credentials,
      headers: auth.headers,
      body: JSON.stringify(built.body),
    });
    rememberVisitorResponse(response);
  } catch (error) {
    if (isAbortError(error)) {
      throw error;
    }
    throw new WikiAIRequestError('The support request could not be sent.', {code: 'proxy_unreachable'});
  }
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  return interpretSupportHttp(response ? response.status : 0, payload);
}
