import React, {createContext, useContext, useEffect, useState} from 'react';

export function readDocumentTheme(root) {
  const node = root || (typeof document !== 'undefined' ? document.documentElement : null);
  if (!node || typeof node.getAttribute !== 'function') {
    return 'light';
  }
  return node.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

const WikiThemeContext = createContext('light');

export function WikiThemeProvider({children, mode}) {
  const [current, setCurrent] = useState(() => (mode === 'dark' || mode === 'light' ? mode : readDocumentTheme()));

  useEffect(() => {
    if (mode === 'dark' || mode === 'light') {
      setCurrent(mode);
      return undefined;
    }
    if (typeof document === 'undefined') {
      return undefined;
    }
    const root = document.documentElement;
    const sync = () => setCurrent(readDocumentTheme(root));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, {attributes: true, attributeFilter: ['data-theme']});
    return () => observer.disconnect();
  }, [mode]);

  return <WikiThemeContext.Provider value={current}>{children}</WikiThemeContext.Provider>;
}

export function useWikiThemeMode() {
  return useContext(WikiThemeContext);
}
