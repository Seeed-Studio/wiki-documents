import config from '../config.js';
import {isAbortError, WikiAIRequestError} from './errors.mjs';
import {assertQuestion, lastUserQuestion, streamMock} from './mock.mjs';
import {messagesForModel} from './modelMessages.mjs';
import {readChatStream} from './stream.mjs';

export async function* streamChat({
  mode,
  conversationId,
  messages,
  signal,
  scenario = 'qa',
  paceMs,
} = {}) {
  assertConversationId(conversationId);
  const modelMessages = messagesForModel(messages);
  const question = assertQuestion(lastUserQuestion(modelMessages));
  if (signal?.aborted) {
    const error = new Error('Aborted');
    error.name = 'AbortError';
    throw error;
  }
  if (mode === 'mock') {
    yield* streamMock({scenario, signal, messages: modelMessages, paceMs, conversationId});
    return;
  }
  if (mode !== 'real') {
    throw new WikiAIRequestError('Unknown API mode.', {code: 'bad_mode'});
  }

  let response;
  try {
    response = await fetch(config.PROXY_CHAT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
      },
      body: JSON.stringify({
        messages: [{role: 'user', content: question}],
      }),
      signal,
    });
  } catch (error) {
    if (isAbortError(error)) {
      throw error;
    }
    throw new WikiAIRequestError(
      'The local API proxy is not reachable. For Search API mode, start it with: node tools/wiki-ai/proxy.cjs',
      {code: 'proxy_unreachable'},
    );
  }

  try {
    yield* readChatStream(response, signal);
  } catch (error) {
    if (signal?.aborted || isAbortError(error)) {
      const aborted = new Error('Aborted');
      aborted.name = 'AbortError';
      throw aborted;
    }
    throw error;
  }
}

function assertConversationId(conversationId) {
  if (conversationId == null) {
    return;
  }
  if (typeof conversationId !== 'string' || conversationId.length < 6 || conversationId.length > 80) {
    throw new WikiAIRequestError('The conversation id is invalid.', {code: 'bad_conversation'});
  }
}
