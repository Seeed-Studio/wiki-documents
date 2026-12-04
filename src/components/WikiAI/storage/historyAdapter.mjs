import {
  getActiveConversationId,
  readConversation,
  toRuntimeRepository,
  upsertStoredMessage,
  deleteStoredMessages,
} from './conversation.mjs';

export function createHistoryAdapter({conversationId, getMode, storage, onStatus}) {
  const report = (result) => {
    if (!result || result.skipped || result.status === 'stale' || result.status === 'scheduled') {
      return;
    }
    onStatus?.(result.status);
  };

  const guard = (work) => {
    try {
      report(work());
    } catch {
      if (getActiveConversationId() === conversationId) {
        onStatus?.('unavailable');
      }
    }
  };

  return {
    scopeId: conversationId,
    async load() {
      try {
        if (getActiveConversationId() !== conversationId) {
          return {headId: null, messages: []};
        }
        const read = readConversation(storage);
        if (read.status !== 'saved' || read.record.conversationId !== conversationId) {
          if (getActiveConversationId() === conversationId) {
            onStatus?.(read.status === 'empty' ? 'saved' : read.status);
          }
          return {headId: null, messages: []};
        }
        onStatus?.('saved');
        return toRuntimeRepository(read.record);
      } catch {
        if (getActiveConversationId() === conversationId) {
          onStatus?.('unavailable');
        }
        return {headId: null, messages: []};
      }
    },
    async append(item) {
      guard(() => upsertStoredMessage({conversationId, mode: getMode(), item, storage}));
    },
    async update(item) {
      guard(() => upsertStoredMessage({conversationId, mode: getMode(), item, storage}));
    },
    async delete(items) {
      guard(() =>
        deleteStoredMessages({
          conversationId,
          ids: (items || []).map((item) => item?.message?.id).filter(Boolean),
          storage,
        }),
      );
    },
  };
}
