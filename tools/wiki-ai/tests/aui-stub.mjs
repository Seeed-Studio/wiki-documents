export function useAuiState(selector) {
  const messages = globalThis.__WIKI_AI_BROWSER_MESSAGES || [];
  return selector({thread: {messages}});
}
