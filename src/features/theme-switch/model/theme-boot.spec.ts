import { resolveTheme, THEME_STORAGE_KEY } from './theme';
import { createThemeBootScript } from './theme-boot';

const runBootScript = (stored: string | null, prefersLight: boolean) => {
  document.documentElement.removeAttribute('data-theme');
  localStorage.clear();
  if (stored !== null) localStorage.setItem(THEME_STORAGE_KEY, stored);
  window.matchMedia = vi.fn().mockReturnValue({ matches: prefersLight }) as typeof window.matchMedia;

  new Function(createThemeBootScript())();
  return document.documentElement.dataset['theme'];
};

describe('theme boot script', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it.each([
    ['dark', false],
    ['dark', true],
    ['light', false],
    ['light', true],
    [null, false],
    [null, true],
    ['garbage', true],
    ['garbage', false],
  ] as const)('stored=%s prefersLight=%s matches resolveTheme', (stored, prefersLight) => {
    expect(runBootScript(stored, prefersLight)).toBe(resolveTheme(stored, prefersLight));
  });

  it('still applies a theme when storage access throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });

    expect(runBootScript(null, true)).toBe('light');
  });

  it('is a self-contained expression without module syntax', () => {
    const script = createThemeBootScript();

    expect(script).not.toMatch(/\b(import|export|const|let)\b|=>/);
    expect(script).toContain(JSON.stringify(THEME_STORAGE_KEY));
  });
});
