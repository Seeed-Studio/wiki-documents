import {toPublicErrorText, WikiAIRequestError} from './errors.mjs';

const SAFE_FINISH_REASONS = new Set(['length', 'content_filter', 'tool_calls', 'function_call']);

function publicFinishReason(value) {
  return typeof value === 'string' && SAFE_FINISH_REASONS.has(value) ? value : 'unexpected';
}

function decodeChunk(decoder, chunk) {
  if (typeof chunk === 'string') {
    return chunk;
  }
  return decoder.decode(chunk, {stream: true});
}

export class OpenAISseParser {
  constructor() {
    this.decoder = new TextDecoder('utf-8');
    this.buffer = '';
    this.doneEmitted = false;
    this.sawFinish = false;
    this.failureReason = '';
  }

  push(chunk) {
    this.buffer += decodeChunk(this.decoder, chunk);
    return this.extract();
  }

  end() {
    this.buffer += this.decoder.decode();
    const events = this.extract();
    const leftover = this.buffer.trim();
    if (leftover && !this.doneEmitted && !this.sawFinish) {
      throw new WikiAIRequestError('The response stream ended before it was complete.', {
        code: 'incomplete_sse',
      });
    }
    if (!this.doneEmitted) {
      if (this.failureReason) {
        throw new WikiAIRequestError(`The response stopped early (${this.failureReason}).`, {
          code: 'incomplete_sse',
        });
      }
      if (this.sawFinish) {
        this.doneEmitted = true;
        events.push({type: 'done'});
      } else {
        throw new WikiAIRequestError('The response stream ended before it was complete.', {
          code: 'incomplete_sse',
        });
      }
    }
    return events;
  }

  extract() {
    let held = '';
    if (this.buffer.endsWith('\r')) {
      held = '\r';
      this.buffer = this.buffer.slice(0, -1);
    }
    const normalized = this.buffer.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    const events = [];
    let working = normalized;
    let splitAt = working.indexOf('\n\n');
    while (splitAt !== -1) {
      const rawEvent = working.slice(0, splitAt);
      working = working.slice(splitAt + 2);
      events.push(...this.consumeEvent(rawEvent));
      splitAt = working.indexOf('\n\n');
    }
    this.buffer = working + held;
    return events;
  }

  consumeEvent(rawEvent) {
    const dataLines = [];
    for (const line of rawEvent.split('\n')) {
      if (!line || line.startsWith(':')) {
        continue;
      }
      if (line.startsWith('data:')) {
        dataLines.push(line.slice(5).replace(/^ /, ''));
      }
    }
    if (dataLines.length === 0) {
      return [];
    }
    const data = dataLines.join('\n');
    if (!data) {
      return [];
    }
    if (data === '[DONE]') {
      if (this.doneEmitted) {
        return [];
      }
      this.doneEmitted = true;
      return [{type: 'done'}];
    }

    let payload;
    try {
      payload = JSON.parse(data);
    } catch {
      throw new WikiAIRequestError('The response stream contained invalid JSON.', {
        code: 'bad_sse',
      });
    }
    if (payload && payload.error) {
      const raw = typeof payload.error === 'string' ? payload.error : payload.error.message;
      throw new WikiAIRequestError(toPublicErrorText(raw, 'The search service returned an error.'), {
        code: 'upstream_error',
      });
    }

    const choice = payload && Array.isArray(payload.choices) ? payload.choices[0] : undefined;
    if (!choice) {
      return [];
    }
    const events = [];
    const delta = choice.delta || {};
    if (typeof delta.content === 'string' && delta.content.length > 0) {
      events.push({type: 'delta', text: delta.content});
    }
    if (choice.finish_reason === 'stop') {
      this.sawFinish = true;
    } else if (choice.finish_reason) {
      this.failureReason = publicFinishReason(choice.finish_reason);
    }
    return events;
  }
}

export async function* readChatStream(response, signal) {
  if (signal?.aborted) {
    const aborted = new Error('Aborted');
    aborted.name = 'AbortError';
    throw aborted;
  }
  if (!response || !response.ok) {
    const status = response ? response.status : 0;
    let message = `Request failed (${status})`;
    let bodyText = '';
    try {
      bodyText = response ? await response.text() : '';
    } catch {
      bodyText = '';
    }
    if (bodyText) {
      try {
        const payload = JSON.parse(bodyText);
        const raw = payload?.error?.message || payload?.message;
        message = toPublicErrorText(raw, message);
      } catch {
        // Keep the status text. A raw error body can contain paths or credentials.
      }
    }
    throw new WikiAIRequestError(message, {status, code: `http_${status}`});
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const payload = await response.json();
    const text = payload?.choices?.[0]?.message?.content;
    if (typeof text === 'string' && text.length > 0) {
      yield {type: 'delta', text};
    }
    yield {type: 'done'};
    return;
  }
  if (!contentType.includes('text/event-stream')) {
    throw new WikiAIRequestError('The chat service returned an unexpected response type.', {
      status: response.status,
      code: 'unexpected_content_type',
    });
  }
  if (!response.body || typeof response.body.getReader !== 'function') {
    throw new WikiAIRequestError('The chat service returned an empty stream.', {
      code: 'empty_stream',
    });
  }

  const parser = new OpenAISseParser();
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
  try {
    while (true) {
      failIfAborted();
      const {value, done} = await reader.read();
      failIfAborted();
      if (done) {
        break;
      }
      if (value) {
        yield* parser.push(value);
      }
    }
    failIfAborted();
    yield* parser.end();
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
