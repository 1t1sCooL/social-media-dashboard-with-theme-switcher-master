import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { THEME_STORAGE_KEY } from './theme';
import { THEME_ATTRIBUTE, ThemeStore } from './theme.store';

const root = document.documentElement;

describe('ThemeStore', () => {
  beforeEach(() => {
    root.removeAttribute(THEME_ATTRIBUTE);
    localStorage.clear();
  });

  it('starts from the theme applied by the boot script', () => {
    root.setAttribute(THEME_ATTRIBUTE, 'light');
    const store = TestBed.inject(ThemeStore);

    expect(store.theme()).toBe('light');
    expect(store.isDark()).toBe(false);
  });

  it('defaults to dark when the document has no valid theme', () => {
    root.setAttribute(THEME_ATTRIBUTE, 'sepia');

    expect(TestBed.inject(ThemeStore).theme()).toBe('dark');
  });

  it('toggles the theme, updates the document and persists the choice', () => {
    root.setAttribute(THEME_ATTRIBUTE, 'dark');
    const store = TestBed.inject(ThemeStore);

    store.toggle();
    expect(store.theme()).toBe('light');
    expect(root.getAttribute(THEME_ATTRIBUTE)).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');

    store.toggle();
    expect(store.isDark()).toBe(true);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });

  it('sets an explicit theme', () => {
    const store = TestBed.inject(ThemeStore);
    store.setTheme('light');

    expect(store.theme()).toBe('light');
    expect(root.getAttribute(THEME_ATTRIBUTE)).toBe('light');
  });

  it('ignores the document and storage on the server', () => {
    root.setAttribute(THEME_ATTRIBUTE, 'light');
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
    const store = TestBed.inject(ThemeStore);

    expect(store.theme()).toBe('dark');
    store.toggle();
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });
});
