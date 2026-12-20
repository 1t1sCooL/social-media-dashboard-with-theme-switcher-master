export type Theme = 'dark' | 'light';

export const THEMES: readonly Theme[] = ['dark', 'light'];
export const DEFAULT_THEME: Theme = 'dark';
export const THEME_STORAGE_KEY = 'smd-theme';
export const PREFERS_LIGHT_QUERY = '(prefers-color-scheme: light)';

export const isTheme = (value: unknown): value is Theme =>
  typeof value === 'string' && (THEMES as readonly string[]).includes(value);

export const resolveTheme = (stored: string | null | undefined, prefersLight: boolean): Theme => {
  if (isTheme(stored)) return stored;
  return prefersLight ? 'light' : DEFAULT_THEME;
};

export const toggleTheme = (theme: Theme): Theme => (theme === 'dark' ? 'light' : 'dark');
