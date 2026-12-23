import React, {createContext, useContext, useMemo} from 'react';
import {translate} from './i18n.mjs';

export const WikiUiContext = createContext(null);

export function WikiUiProvider({value, children}) {
  const parent = useContext(WikiUiContext);
  const merged = useMemo(() => ({...(parent || {}), ...(value || {})}), [parent, value]);
  return <WikiUiContext.Provider value={merged}>{children}</WikiUiContext.Provider>;
}

export function useWikiUi() {
  return useContext(WikiUiContext);
}

export function useWikiT() {
  const ui = useContext(WikiUiContext);
  if (ui && typeof ui.t === 'function') {
    return ui.t;
  }
  return (key, vars) => translate('en', key, vars);
}
