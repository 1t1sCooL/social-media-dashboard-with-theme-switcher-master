import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

import { writeStorage } from '@/shared/lib/storage';

import { DEFAULT_THEME, isTheme, type Theme, THEME_STORAGE_KEY, toggleTheme } from './theme';

export const THEME_ATTRIBUTE = 'data-theme';

const readDocumentTheme = (root: HTMLElement): Theme => {
  const value = root.getAttribute(THEME_ATTRIBUTE);
  return isTheme(value) ? value : DEFAULT_THEME;
};

@Injectable({ providedIn: 'root' })
export class ThemeStore {
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly storage = this.isBrowser ? globalThis.localStorage : undefined;

  private readonly current = signal<Theme>(
    this.isBrowser ? readDocumentTheme(this.root) : DEFAULT_THEME,
  );

  readonly theme = this.current.asReadonly();
  readonly isDark = computed(() => this.current() === 'dark');

  readonly setTheme = (theme: Theme): void => {
    this.current.set(theme);
    this.root.setAttribute(THEME_ATTRIBUTE, theme);
    writeStorage(this.storage, THEME_STORAGE_KEY, theme);
  };

  readonly toggle = (): void => this.setTheme(toggleTheme(this.current()));
}
