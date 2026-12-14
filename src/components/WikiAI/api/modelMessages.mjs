export function messagesForModel(messages) {
  if (!Array.isArray(messages)) {
    return [];
  }
  return messages
    .map((message) => {
      if (!message || (message.role !== 'user' && message.role !== 'assistant')) {
        return null;
      }
      const content = textFromContent(message.content);
      if (!content.trim()) {
        return null;
      }
      return {role: message.role, content};
    })
    .filter(Boolean);
}

function textFromContent(content) {
  if (typeof content === 'string') {
    return content;
  }
  if (!Array.isArray(content)) {
    return '';
  }
  return content
    .filter((part) => part && part.type === 'text' && typeof part.text === 'string')
    .map((part) => part.text)
    .join('\n');
}
