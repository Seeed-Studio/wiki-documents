export class WikiAIRequestError extends Error {
  constructor(message, details = {}) {
    super(message);
    this.name = 'WikiAIRequestError';
    this.status = details.status;
    this.code = details.code;
    const retry = details.retryAfterSeconds;
    this.retryAfterSeconds = typeof retry === 'number' && Number.isFinite(retry) && retry >= 0 ? Math.floor(retry) : 0;
  }
}

export function abortError() {
  const error = new Error('Aborted');
  error.name = 'AbortError';
  return error;
}

export function isAbortError(error) {
  return Boolean(error) && (error.name === 'AbortError' || error.code === 'ABORT_ERR');
}

const SENSITIVE_ERROR_TEXT =
  /bearer\s+[a-z0-9\-._~+/]+=*|authorization\s*:\s*\S|(?:api[_-]?key|client[_-]?secret|access[_-]?token|session[_-]?token|password)\s*[:=]\s*\S|[a-z]:\\|\/(?:home|var|usr|opt|etc|root|users|node_modules)\/|\n\s*at\s+|-----BEGIN |sk-[a-z0-9]/i;

export function toPublicErrorText(value, fallback = 'The response did not finish.') {
  if (typeof value !== 'string') {
    return fallback;
  }
  const text = value.trim();
  if (!text || text.length > 300 || /[\r\n]/.test(text) || SENSITIVE_ERROR_TEXT.test(text)) {
    return fallback;
  }
  return text;
}
