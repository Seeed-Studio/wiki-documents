import {toPublicErrorText} from './errors.mjs';
import {readConversation, saveSnapshot, upsertStoredMessage} from '../storage/conversation.mjs';

export function answerPersistStatus(outcome, error) {
  if (outcome === 'done') {
    return {type: 'complete', reason: 'stop'};
  }
  if (outcome === 'aborted') {
    return {type: 'incomplete', reason: 'cancelled'};
  }
  if (outcome === 'failed') {
    const message = toPublicErrorText(
      error && typeof error.message === 'string' ? error.message : '',
      'The response did not finish.',
    );
    return message
      ? {type: 'incomplete', reason: 'error', error: message}
      : {type: 'incomplete', reason: 'error'};
  }
  return {type: 'incomplete', reason: 'other'};
}

export function commitTrackedAnswer({
  conversationId,
  mode,
  messageId,
  parentId,
  createdAt,
  outcome,
  error,
  content,
  agentSession,
  quota,
  storage,
} = {}) {
  try {
    if (!conversationId) {
      return {ok: false, status: 'stale', skipped: true};
    }
    let wrote = {ok: true, status: 'saved', skipped: true};
    if (typeof messageId === 'string' && messageId) {
      wrote = upsertStoredMessage({
        conversationId,
        mode,
        storage,
        item: {
          parentId: typeof parentId === 'string' ? parentId : null,
          message: {
            id: messageId,
            role: 'assistant',
            createdAt,
            status: answerPersistStatus(outcome, error),
            content: Array.isArray(content) ? content : [],
          },
        },
      });
      if (wrote && (wrote.status === 'stale' || wrote.skipped)) {
        return wrote;
      }
    }
    const read = readConversation(storage);
    if (read.status !== 'saved' || read.record.conversationId !== conversationId) {
      return wrote;
    }
    return saveSnapshot({
      conversationId,
      mode: mode || read.record.mode,
      storage,
      repository: {headId: read.record.headId, messages: read.record.messages},
      agentSession,
      quota,
    });
  } catch {
    return {ok: false, status: 'unavailable'};
  }
}
