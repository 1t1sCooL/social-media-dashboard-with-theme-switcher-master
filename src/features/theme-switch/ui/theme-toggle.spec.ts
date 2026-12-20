import { renderComponent } from '@/shared/lib/testing/render-component';

import { THEME_STORAGE_KEY } from '../model/theme';
import { THEME_ATTRIBUTE } from '../model/theme.store';
import { ThemeToggle } from './theme-toggle';

const root = document.documentElement;

const setup = async () => {
  const rendered = await renderComponent(ThemeToggle);
  const button = rendered.host.querySelector<HTMLButtonElement>('button[role="switch"]');
  if (!button) throw new Error('switch not rendered');
  return { ...rendered, button };
};

describe('ThemeToggle', () => {
  beforeEach(() => {
    root.setAttribute(THEME_ATTRIBUTE, 'dark');
    localStorage.clear();
  });

  it('renders an accessible switch labelled "Dark Mode"', async () => {
    const { button } = await setup();

    expect(button.type).toBe('button');
    expect(button.labels?.[0]?.textContent?.trim()).toBe('Dark Mode');
    expect(button.getAttribute('aria-checked')).toBe('true');
  });

  it('reflects the light theme as unchecked', async () => {
    root.setAttribute(THEME_ATTRIBUTE, 'light');
    const { button } = await setup();

    expect(button.getAttribute('aria-checked')).toBe('false');
  });

  it('switches the theme on click', async () => {
    const { button, fixture } = await setup();

    button.click();
    await fixture.whenStable();

    expect(button.getAttribute('aria-checked')).toBe('false');
    expect(root.getAttribute(THEME_ATTRIBUTE)).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('switches the theme when the label is clicked', async () => {
    const { host, button, fixture } = await setup();

    host.querySelector('label')?.click();
    await fixture.whenStable();

    expect(button.getAttribute('aria-checked')).toBe('false');
  });
});
