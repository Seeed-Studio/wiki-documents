const DEFAULT_ORIGIN = 'http://127.0.0.1:18765';

function browserApiOrigin() {
  if (typeof window === 'undefined' || typeof window.__WIKI_AI_API_ORIGIN__ !== 'string') {
    return '';
  }
  try {
    const url = new URL(window.__WIKI_AI_API_ORIGIN__.trim());
    if (url.username || url.password || url.search || url.hash || (url.pathname !== '/' && url.pathname !== '')) {
      return '';
    }
    const loopback = url.protocol === 'http:' && (url.hostname === '127.0.0.1' || url.hostname === 'localhost');
    const production = url.protocol === 'https:' && url.hostname === 'omega-agent.seeed.cc' && url.port === '';
    if (!loopback && !production) {
      return '';
    }
    return url.origin;
  } catch {
    return '';
  }
}

function apiOrigin() {
  return browserApiOrigin() || DEFAULT_ORIGIN;
}

function usesHeaderVisitor() {
  return browserApiOrigin() !== '';
}

function apiUrl(pathname) {
  return `${apiOrigin()}${pathname}`;
}
const MAX_QUESTION_LENGTH = 512;
const AGENT_MAX_QUESTION_LENGTH = 12000;

const SUGGESTED_QUESTIONS = [
  'B601-RS compared with DM version',
  'How much for 20x XIAO ESP32C3 and show me the certificates',
  'I want some sound solutions regarding meetings',
];

const SCENARIOS = [
  {id: 'qa', label: '1. Technical Q&A'},
  {id: 'code', label: '2. Code and table'},
  {id: 'long', label: '3. Long answer'},
  {id: 'stream', label: '4. Slow stream'},
  {id: 'error-request', label: '5a. Request failed'},
  {id: 'error-unavailable', label: '5b. Service unavailable'},
  {id: 'error-disconnect', label: '5c. Stream disconnected'},
  {id: 'context', label: '6. Context follow-up'},
  {id: 'agent', label: '7. Agent progress'},
];

const MOCK_BANNER =
  'Mock API: these answers are simulated in your browser. They are not from the Seeed search service.';
const REAL_BANNER =
  'Search API (Retrieval only): the current service returns related sentences and links for the latest question only. It does not generate a summary and does not use earlier messages.';

module.exports = {
  get PROXY_ORIGIN() {
    return apiOrigin();
  },
  get PROXY_CHAT_URL() {
    return apiUrl('/api/wiki-ai/chat');
  },
  get AGENT_SESSION_URL() {
    return apiUrl('/api/wiki-ai/agent/sessions');
  },
  get AGENT_CHAT_URL() {
    return apiUrl('/api/wiki-ai/agent/chat');
  },
  get AGENT_FEEDBACK_URL() {
    return apiUrl('/api/wiki-ai/agent/feedback');
  },
  get AGENT_ACTIONS_URL() {
    return apiUrl('/api/wiki-ai/agent/answer-actions');
  },
  get AGENT_SUPPORT_URL() {
    return apiUrl('/api/wiki-ai/agent/support-tickets');
  },
  apiOrigin,
  usesHeaderVisitor,
  MAX_QUESTION_LENGTH,
  AGENT_MAX_QUESTION_LENGTH,
  SUGGESTED_QUESTIONS,
  SCENARIOS,
  MOCK_BANNER,
  REAL_BANNER,
};
