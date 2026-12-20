import { DEFAULT_THEME, isTheme, resolveTheme, toggleTheme } from './theme';

describe('theme model', () => {
  it('recognises only known themes', () => {
    expect(isTheme('dark')).toBe(true);
    expect(isTheme('light')).toBe(true);
    expect(isTheme('sepia')).toBe(false);
    expect(isTheme(null)).toBe(false);
    expect(isTheme(1)).toBe(false);
  });

  it('prefers a stored theme over the system preference', () => {
    expect(resolveTheme('dark', true)).toBe('dark');
    expect(resolveTheme('light', false)).toBe('light');
  });

  it('falls back to the system preference, then to dark', () => {
    expect(resolveTheme(null, true)).toBe('light');
    expect(resolveTheme('garbage', true)).toBe('light');
    expect(resolveTheme(undefined, false)).toBe(DEFAULT_THEME);
    expect(DEFAULT_THEME).toBe('dark');
  });

  it('toggles between dark and light', () => {
    expect(toggleTheme('dark')).toBe('light');
    expect(toggleTheme('light')).toBe('dark');
  });
});
