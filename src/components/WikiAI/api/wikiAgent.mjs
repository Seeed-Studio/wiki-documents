import config from '../config.js';
import {isAbortError, WikiAIRequestError} from './errors.mjs';
import {confirmedResultModel, isModelProfile, isPublicId} from './ids.mjs';
import {readNdjsonStream} from './ndjson.mjs';
import {sanitizeTurn} from './sessionState.mjs';
import {safeReplySources} from './snapshot.mjs';
import {rememberVisitorResponse, visitorRequestOptions} from './visitorCredential.mjs';

export const AGENT_MAX_QUESTION_LENGTH = 12000;

export function assertAgentMessage(message) {
  if (typeof message !== 'string') {
    throw new WikiAIRequestError('A text question is required.', {code: 'empty_question'});
  }
  const trimmed = message.trim();
  if (!trimmed) {
    throw new WikiAIRequestError('A text question is required.', {code: 'empty_question'});
  }
  if (trimmed.length > AGENT_MAX_QUESTION_LENGTH) {
    throw new WikiAIRequestError(`Questions are limited to ${AGENT_MAX_QUESTION_LENGTH} characters.`, {
      code: 'question_too_long',
    });
  }
  return trimmed;
}

export function buildAgentChatBody({conversationId, turnId, message, model} = {}) {
  if (!isPublicId(conversationId) || !isPublicId(turnId)) {
    throw new WikiAIRequestError('The conversation id is invalid.', {code: 'bad_conversation'});
  }
  const body = {
    conversationId,
    turnId,
    message: assertAgentMessage(message),
  };
  if (model === undefined) {
    return body;
  }
  if (!isModelProfile(model)) {
    throw new WikiAIRequestError('The request is invalid.', {code: 'bad_model'});
  }
  body.model = model;
  return body;
}

export async function* streamWikiAgent({conversationId, turnId, message, model, signal, fetchImpl, url} = {}) {
  const body = buildAgentChatBody({conversationId, turnId, message, model});
  const request = fetchImpl || globalThis.fetch;
  const auth = visitorRequestOptions({
    'Content-Type': 'application/json',
    Accept: 'application/x-ndjson',
    'X-Wiki-AI-Features': 'queue',
  });
  let response;
  try {
    response = await request(url || config.AGENT_CHAT_URL, {
      method: 'POST',
      credentials: auth.credentials,
      headers: auth.headers,
      body: JSON.stringify(body),
      signal,
    });
    rememberVisitorResponse(response);
  } catch (error) {
    if (signal?.aborted || isAbortError(error)) {
      const aborted = new Error('Aborted');
      aborted.name = 'AbortError';
      throw aborted;
    }
    throw new WikiAIRequestError(
      config.usesHeaderVisitor()
        ? 'The chat service is unavailable.'
        : 'The local API proxy is not reachable. For Wiki Agent mode, start it with: node tools/wiki-ai/proxy.cjs',
      {code: 'proxy_unreachable'},
    );
  }

  for await (const event of readNdjsonStream(response, signal)) {
    if (event.type === 'answer_delta') {
      yield {type: 'delta', text: event.delta};
      continue;
    }
    if (event.type === 'answer_reset') {
      yield {type: 'reset'};
      continue;
    }
    if (event.type === 'queue') {
      yield {type: 'queue', position: event.position, waitSeconds: event.waitSeconds};
      continue;
    }
    if (event.type === 'activity') {
      yield {
        type: 'activity',
        step: event.step,
        elapsedMs: event.elapsedMs,
        ...(event.label ? {label: event.label} : {}),
        ...(event.description ? {description: event.description} : {}),
      };
      continue;
    }
    if (event.type === 'quota') {
      yield {type: 'quota', quota: event.quota};
      continue;
    }
    if (event.type === 'result') {
      const reportedModel = confirmedResultModel(event.result.model);
      const turn = sanitizeTurn({
        conversationId: event.result.conversationId,
        turnId: event.result.turnId,
        attemptId: event.result.attemptId,
        feedbackAvailable: event.result.actions.feedbackAvailable,
        supportAvailable: event.result.actions.supportAvailable,
        rating: null,
        ...(reportedModel ? {model: reportedModel} : {}),
      });
      if (!turn) {
        throw new WikiAIRequestError('The response did not finish.', {code: 'bad_result'});
      }
      yield {
        type: 'result',
        text: event.result.reply.text,
        sources: safeReplySources(event.result.reply.sources),
        turn,
        ...(reportedModel ? {model: reportedModel} : {}),
        ...(Array.isArray(event.result.activity) ? {activity: event.result.activity} : {}),
      };
      yield {type: 'done'};
    }
  }
}
