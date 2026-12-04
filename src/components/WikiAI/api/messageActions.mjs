export const COPY_FEEDBACK_MS = 1500;

export function copyableAnswerText(message) {
  if (!message || message.role !== 'assistant') {
    return '';
  }
  const content = message.content;
  const parts = typeof content === 'string' ? [{type: 'text', text: content}] : Array.isArray(content) ? content : [];
  return parts
    .filter((part) => part && part.type === 'text' && typeof part.text === 'string')
    .map((part) => part.text)
    .join('\n\n');
}

export async function writeAnswerToClipboard(message, clipboard) {
  const text = copyableAnswerText(message);
  if (!text.trim()) {
    return {ok: false, copied: false};
  }
  const writer = clipboard === undefined ? globalThis.navigator?.clipboard : clipboard;
  if (!writer || typeof writer.writeText !== 'function') {
    return {ok: false, copied: false};
  }
  try {
    await writer.writeText(text);
    return {ok: true, copied: true};
  } catch {
    return {ok: false, copied: false};
  }
}

export function nextVote(current, choice) {
  if (choice !== 'up' && choice !== 'down') {
    return current ?? null;
  }
  return current === choice ? null : choice;
}
