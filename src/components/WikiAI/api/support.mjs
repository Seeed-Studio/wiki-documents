import {messagesForModel} from './modelMessages.mjs';

export const SUPPORT_SOURCE = 'wiki_ai';
export const SUPPORT_TICKET_PATH = '/api/wiki-ai/support/tickets';
export const SUPPORT_PREVIEW_MESSAGE = 'Preview completed. No support request has been sent.';

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$/;

export function isValidSupportEmail(value) {
  if (typeof value !== 'string') {
    return false;
  }
  const email = value.trim();
  if (email.length < 6 || email.length > 254 || email.includes('..')) {
    return false;
  }
  const at = email.indexOf('@');
  if (at <= 0 || at !== email.lastIndexOf('@')) {
    return false;
  }
  if (email.slice(0, at).length > 64) {
    return false;
  }
  return EMAIL_PATTERN.test(email);
}

export function hasCompletedAssistantAnswer(messages) {
  if (!Array.isArray(messages)) {
    return false;
  }
  return messages.some((message) => {
    if (!message || message.role !== 'assistant' || message.status?.type !== 'complete') {
      return false;
    }
    return messagesForModel([message]).length > 0;
  });
}

export function issueDescriptionFromMessages(messages) {
  return messagesForModel(messages)
    .filter((message) => message.role === 'user')
    .map((message) => message.content.trim())
    .filter(Boolean)
    .join('\n\n');
}

export function conversationForSupport(messages) {
  return messagesForModel(messages).map((message) => ({
    role: message.role,
    content: message.content,
  }));
}

export function canSubmitSupport(email, description) {
  return isValidSupportEmail(email) && typeof description === 'string' && description.trim().length > 0;
}

function publicConversationId(value) {
  if (typeof value !== 'string') {
    return '';
  }
  const id = value.trim();
  return /^conv_[A-Za-z0-9_-]{1,80}$/.test(id) ? id : '';
}

export function previewSupportRequest({
  conversationId,
  email,
  description,
  includeConversation = false,
  messages,
} = {}) {
  const emailText = typeof email === 'string' ? email.trim() : '';
  const descriptionText = typeof description === 'string' ? description.trim() : '';
  if (!canSubmitSupport(emailText, descriptionText)) {
    return {ok: false, reason: 'invalid', message: '', ticket: null, sent: false};
  }
  return {
    ok: true,
    reason: 'preview',
    sent: false,
    message: SUPPORT_PREVIEW_MESSAGE,
    ticket: {
      source: SUPPORT_SOURCE,
      conversationId: publicConversationId(conversationId),
      email: emailText,
      description: descriptionText,
      conversation: includeConversation === true ? conversationForSupport(messages) : [],
    },
  };
}

export function createSupportPreview() {
  let locked = false;
  return function submitSupportPreview(input) {
    if (locked) {
      return {ok: false, reason: 'duplicate', message: '', ticket: null, sent: false};
    }
    const result = previewSupportRequest(input);
    if (result.ok) {
      locked = true;
    }
    return result;
  };
}
