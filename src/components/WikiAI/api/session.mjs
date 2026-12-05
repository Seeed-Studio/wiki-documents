import config from '../config.js';
import {isAbortError, WikiAIRequestError} from './errors.mjs';
import {isPublicId} from './ids.mjs';
import {normalizeQuota} from './quota.mjs';
import {normalizeIntegration} from './sessionState.mjs';
import {clearVisitorToken, rememberVisitorResponse, visitorRequestOptions} from './visitorCredential.mjs';

async function postSession(request, url) {
  const auth = visitorRequestOptions({
    'Content-Type': 'application/json',
    Accept: 'application/json',
  });
  return request(url, {
    method: 'POST',
    credentials: auth.credentials,
    headers: auth.headers,
    body: '{}',
  });
}

export async function createAgentSession({fetchImpl, url} = {}) {
  const request = fetchImpl || globalThis.fetch;
  const endpoint = url || config.AGENT_SESSION_URL;
  let response;
  try {
    response = await postSession(request, endpoint);
    rememberVisitorResponse(response);
    if (response && response.status === 401 && config.usesHeaderVisitor()) {
      clearVisitorToken();
      response = await postSession(request, endpoint);
      rememberVisitorResponse(response);
    }
  } catch (error) {
    if (isAbortError(error)) {
      throw error;
    }
    throw new WikiAIRequestError(
      config.usesHeaderVisitor() ? 'The chat service is unavailable.' : 'The local API proxy is not reachable.',
      {code: 'proxy_unreachable'},
    );
  }
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  const reported = payload && payload.error && payload.error.code;
  if (response && response.status === 429 && reported === 'busy') {
    const retry = Number(response.headers && response.headers.get ? response.headers.get('Retry-After') : NaN);
    throw new WikiAIRequestError('High demand, please try again in a few minutes.', {
      status: 429,
      code: 'busy',
      retryAfterSeconds: Number.isFinite(retry) && retry >= 0 ? Math.floor(retry) : 30,
    });
  }
  if (!response || response.status !== 201 || !payload || typeof payload !== 'object' || !isPublicId(payload.conversationId)) {
    throw new WikiAIRequestError('A new chat could not be started.', {
      status: response ? response.status : 0,
      code: response && response.status === 401 ? 'visitor_expired' : 'session_create_failed',
    });
  }
  return {
    conversationId: payload.conversationId,
    expiresAt: typeof payload.expiresAt === 'string' ? payload.expiresAt.slice(0, 80) : '',
    integration: normalizeIntegration(payload.integration),
    quota: normalizeQuota(payload.quota),
  };
}
