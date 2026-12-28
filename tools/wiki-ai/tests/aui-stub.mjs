export function useAuiState(selector) {
  const messages = globalThis.__WIKI_AI_BROWSER_MESSAGES || [];
  const message = globalThis.__WIKI_AI_AUI_MESSAGE || {status: {type: 'running'}, content: []};
  return selector({thread: {messages}, message});
}
