import {toPublicErrorText, WikiAIRequestError} from './errors.mjs';
import {confirmedResultModel, isPublicId} from './ids.mjs';
import {ACTIVITY_LIMIT, normalizeActivityMilestone} from './progress.mjs';
import {normalizeQuota} from './quota.mjs';
import {safeReplySources} from './snapshot.mjs';

const DEFAULT_MAX_EVENT_BYTES = 256 * 1024;
const DEFAULT_MAX_TOTAL_BYTES = 2 * 1024 * 1024;

function byteLength(value) {
  if (typeof value === 'string') {
    return new TextEncoder().encode(value).length;
  }
  if (value && typeof value.byteLength === 'number') {
    return value.byteLength;
  }
  return 0;
}

function decodeChunk(decoder, chunk) {
  if (typeof chunk === 'string') {
    return chunk;
  }
  return decoder.decode(chunk, {stream: true});
}

function sanitizeUnsupported(value) {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((item) => typeof item === 'string' && item.length > 0 && item.length <= 200).slice(0, 20);
}

function publicStreamError(payload) {
  const candidates = [payload && payload.message, payload && payload.error, payload && payload.reason];
  for (const value of candidates) {
    if (typeof value === 'string') {
      return toPublicErrorText(value, 'The response did not finish.');
    }
    if (value && typeof value === 'object' && typeof value.message === 'string') {
      return toPublicErrorText(value.message, 'The response did not finish.');
    }
  }
  return 'The response did not finish.';
}

function publicActivitySnapshot(list) {
  const steps = [];
  const seen = new Set();
  for (const entry of list) {
    if (steps.length >= ACTIVITY_LIMIT) {
      break;
    }
    const step = normalizeActivityMilestone(entry);
    if (!step || seen.has(step.stepId)) {
      continue;
    }
    seen.add(step.stepId);
    const published = {step: step.stepId, elapsedMs: step.elapsedMs};
    if (step.label) {
      published.label = step.label;
    }
    if (step.description) {
      published.description = step.description;
    }
    steps.push(published);
  }
  return steps;
}

function publicResult(payload) {
  const result = payload && payload.result;
  const reply = result && result.reply;
  if (!result || !reply || typeof reply.text !== 'string') {
    return null;
  }
  if (!isPublicId(result.conversationId) || !isPublicId(result.turnId) || !isPublicId(result.attemptId)) {
    return null;
  }
  const actions = result.actions && typeof result.actions === 'object' ? result.actions : {};
  const published = {
    conversationId: result.conversationId,
    turnId: result.turnId,
    attemptId: result.attemptId,
    reply: {
      text: reply.text,
      unsupported: sanitizeUnsupported(reply.unsupported),
      sources: safeReplySources(reply.sources),
    },
    actions: {
      feedbackAvailable: actions.feedbackAvailable === true,
      supportAvailable: actions.supportAvailable === true,
    },
  };
  const model = confirmedResultModel(result.model);
  if (model) {
    published.model = model;
  }
  if (Array.isArray(result.activity)) {
    published.activity = publicActivitySnapshot(result.activity);
  }
  return published;
}

export class NdjsonStreamParser {
  constructor(options = {}) {
    this.decoder = new TextDecoder('utf-8');
    this.buffer = '';
    this.totalBytes = 0;
    this.terminal = null;
    this.activitySteps = new Set();
    this.activitySignatures = new Map();
    this.maxEventBytes = options.maxEventBytes || DEFAULT_MAX_EVENT_BYTES;
    this.maxTotalBytes = options.maxTotalBytes || DEFAULT_MAX_TOTAL_BYTES;
  }

  push(chunk) {
    this.totalBytes += byteLength(chunk);
    if (this.totalBytes > this.maxTotalBytes) {
      throw new WikiAIRequestError('The response is too large.', {code: 'response_too_large'});
    }
    this.buffer += decodeChunk(this.decoder, chunk);
    return this.drain(false);
  }

  end() {
    this.buffer += this.decoder.decode();
    const drained = this.drain(true);
    if (!drained.failure && !this.terminal) {
      drained.failure = new WikiAIRequestError('The response stream ended before it was complete.', {
        code: 'incomplete_ndjson',
      });
    }
    return drained;
  }

  drain(final) {
    let held = '';
    if (!final && this.buffer.endsWith('\r')) {
      held = '\r';
      this.buffer = this.buffer.slice(0, -1);
    }
    const normalized = this.buffer.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    const lines = normalized.split('\n');
    if (!final) {
      this.buffer = (lines.pop() || '') + held;
      if (byteLength(this.buffer) > this.maxEventBytes) {
        throw new WikiAIRequestError('The response event is too large.', {code: 'event_too_large'});
      }
    } else {
      this.buffer = '';
    }
    const events = [];
    let failure = null;
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) {
        continue;
      }
      if (byteLength(trimmed) > this.maxEventBytes) {
        failure = new WikiAIRequestError('The response event is too large.', {code: 'event_too_large'});
        break;
      }
      try {
        const event = this.consumeLine(trimmed);
        if (event) {
          events.push(event);
        }
      } catch (error) {
        failure = error;
        break;
      }
    }
    return {events, failure};
  }

  consumeLine(line) {
    if (this.terminal) {
      return null;
    }
    let payload;
    try {
      payload = JSON.parse(line);
    } catch {
      throw new WikiAIRequestError('The response stream contained invalid JSON.', {code: 'bad_ndjson'});
    }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload) || typeof payload.type !== 'string') {
      return null;
    }
    if (payload.type === 'answer_delta') {
      if (typeof payload.delta !== 'string' || payload.delta.length === 0) {
        return null;
      }
      return {type: 'answer_delta', delta: payload.delta};
    }
    if (payload.type === 'answer_reset') {
      return {type: 'answer_reset'};
    }
    if (payload.type === 'activity') {
      const step = normalizeActivityMilestone(payload);
      if (!step) {
        return null;
      }
      if (this.activitySteps.has(step.stepId) && !step.label && !step.description) {
        return null;
      }
      const signature = `${step.label || ''}\n${step.description || ''}`;
      if (this.activitySignatures.get(step.stepId) === signature) {
        return null;
      }
      this.activitySteps.add(step.stepId);
      this.activitySignatures.set(step.stepId, signature);
      const event = {type: 'activity', step: step.stepId, elapsedMs: step.elapsedMs};
      if (step.label) {
        event.label = step.label;
      }
      if (step.description) {
        event.description = step.description;
      }
      return event;
    }
    if (payload.type === 'queue') {
      const position = payload.position;
      if (typeof position !== 'number' || !Number.isInteger(position) || position < 0 || position > 100000) {
        return null;
      }
      const waitSeconds = payload.waitSeconds;
      const wait =
        typeof waitSeconds === 'number' && Number.isFinite(waitSeconds) && waitSeconds >= 0 && waitSeconds <= 86400
          ? Math.floor(waitSeconds)
          : 0;
      return {type: 'queue', position, waitSeconds: wait};
    }
    if (payload.type === 'result') {
      const result = publicResult(payload);
      if (!result) {
        throw new WikiAIRequestError('The response did not finish.', {code: 'bad_result'});
      }
      this.terminal = 'result';
      return {type: 'result', result};
    }
    if (payload.type === 'error') {
      this.terminal = 'error';
      throw new WikiAIRequestError(publicStreamError(payload), {code: 'agent_error', status: 200});
    }
    if (payload.type === 'quota') {
      const quota = normalizeQuota(payload.quota);
      return quota ? {type: 'quota', quota} : null;
    }
    return null;
  }
}

function chatHttpError(status, payload) {
  const raw = payload?.error?.message || payload?.message;
  let fallback = `Request failed (${status})`;
  let code = `http_${status}`;
  let preferFallback = false;
  const reported = payload?.error?.code;
  if (status === 429 && reported === 'quota_exhausted') {
    fallback = 'Conversation limit reached.';
    code = 'quota_exhausted';
    preferFallback = true;
  } else if (status === 429 && reported === 'rate_limited') {
    fallback = 'Too many requests. Please wait and try again.';
    code = 'rate_limited';
    preferFallback = true;
  } else if (status === 429 && reported === 'busy') {
    fallback =
      'The assistant is busy with another reply, or the service is at capacity. This is not a conversation limit.';
    code = 'busy';
    preferFallback = true;
  } else if (status === 429) {
    fallback =
      'The assistant is busy with another reply, or the service is at capacity. This is not a conversation limit.';
    code = 'http_429';
    preferFallback = true;
  } else if ((status === 403 || status === 404) && reported === 'closed') {
    fallback = 'Wiki AI is not available right now.';
    code = 'closed';
    preferFallback = true;
  } else if (status === 403 || status === 404) {
    fallback = 'This chat is no longer available on the server. Start a new chat to continue.';
    code = 'session_unavailable';
    preferFallback = true;
  } else if (status === 401 && (reported === 'visitor_invalid' || reported === 'visitor_expired')) {
    fallback = 'This browser session is not valid. Start a new chat.';
    code = 'visitor_expired';
    preferFallback = true;
  } else if (status === 401) {
    fallback = 'The chat service could not authenticate this request.';
    code = 'auth_failed';
    preferFallback = true;
  } else if (status === 503) {
    fallback = 'The chat service is unavailable.';
    code = 'unavailable';
  }
  const message = preferFallback ? fallback : toPublicErrorText(typeof raw === 'string' ? raw : '', fallback);
  return new WikiAIRequestError(message, {status, code});
}

export async function* readNdjsonStream(response, signal) {
  if (signal?.aborted) {
    const aborted = new Error('Aborted');
    aborted.name = 'AbortError';
    throw aborted;
  }
  if (!response || !response.ok) {
    const status = response ? response.status : 0;
    let payload = null;
    try {
      payload = response ? await response.json() : null;
    } catch {
      payload = null;
    }
    const error = chatHttpError(status, payload);
    const quota = normalizeQuota(payload && payload.quota);
    if (quota) {
      error.quota = quota;
    }
    const retry = Number(response.headers && response.headers.get ? response.headers.get('Retry-After') : NaN);
    if ((error.code === 'busy' || error.code === 'http_429') && Number.isFinite(retry) && retry >= 0) {
      error.retryAfterSeconds = Math.floor(retry);
    }
    throw error;
  }
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/x-ndjson')) {
    throw new WikiAIRequestError('The chat service returned an unexpected response type.', {
      status: response.status,
      code: 'unexpected_content_type',
    });
  }
  if (!response.body || typeof response.body.getReader !== 'function') {
    throw new WikiAIRequestError('The chat service returned an empty stream.', {code: 'empty_stream'});
  }

  const parser = new NdjsonStreamParser();
  const reader = response.body.getReader();
  let removeAbort = () => {};
  if (signal) {
    const onAbort = () => {
      reader.cancel().catch(() => {});
    };
    signal.addEventListener('abort', onAbort);
    removeAbort = () => signal.removeEventListener('abort', onAbort);
  }
  const failIfAborted = () => {
    if (signal?.aborted) {
      const aborted = new Error('Aborted');
      aborted.name = 'AbortError';
      throw aborted;
    }
  };
  const emit = function* (batch) {
    for (const event of batch.events) {
      yield event;
    }
    if (batch.failure) {
      throw batch.failure;
    }
  };
  try {
    while (true) {
      failIfAborted();
      const {value, done} = await reader.read();
      failIfAborted();
      if (done) {
        break;
      }
      if (value) {
        yield* emit(parser.push(value));
      }
    }
    failIfAborted();
    yield* emit(parser.end());
  } catch (error) {
    if (signal?.aborted) {
      const aborted = new Error('Aborted');
      aborted.name = 'AbortError';
      throw aborted;
    }
    throw error;
  } finally {
    removeAbort();
    try {
      reader.releaseLock();
    } catch {
      // The reader may already be released after a cancel.
    }
  }
}
