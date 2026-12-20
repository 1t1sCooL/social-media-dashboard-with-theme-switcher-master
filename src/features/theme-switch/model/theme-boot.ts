import { DEFAULT_THEME, PREFERS_LIGHT_QUERY, THEME_STORAGE_KEY, THEMES } from './theme';

const json = (value: unknown) => JSON.stringify(value);

/**
 * Inlined verbatim into index.html <head> so it runs before the first paint:
 * plain ES5, no imports, behaviourally identical to `resolveTheme`.
 */
export const createThemeBootScript = (): string =>
  '(function(){var t=null;' +
  `try{t=localStorage.getItem(${json(THEME_STORAGE_KEY)})}catch(e){}` +
  `if(${json(THEMES)}.indexOf(t)<0)` +
  `t=window.matchMedia&&matchMedia(${json(PREFERS_LIGHT_QUERY)}).matches?"light":${json(DEFAULT_THEME)};` +
  'document.documentElement.dataset.theme=t})()';
