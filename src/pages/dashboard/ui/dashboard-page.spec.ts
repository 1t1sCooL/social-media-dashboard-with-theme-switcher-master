import { THEME_ATTRIBUTE, THEME_STORAGE_KEY } from '@/features/theme-switch';
import { renderComponent, textOf } from '@/shared/lib/testing/render-component';

import { DashboardPage } from './dashboard-page';

const root = document.documentElement;

describe('DashboardPage', () => {
  beforeEach(() => {
    root.setAttribute(THEME_ATTRIBUTE, 'dark');
    localStorage.clear();
  });

  it('lays out the landmarks in order with the footer outside main', async () => {
    const { host } = await renderComponent(DashboardPage);
    const landmarks = [...host.querySelectorAll('header, main, footer')].map((element) => element.tagName);

    expect(landmarks).toEqual(['HEADER', 'MAIN', 'FOOTER']);
    expect(host.querySelector('main footer')).toBeNull();
    expect(host.querySelectorAll('h1')).toHaveLength(1);
  });

  it('renders the complete dashboard content', async () => {
    const { host } = await renderComponent(DashboardPage);
    const main = host.querySelector('main');

    expect(main?.querySelectorAll('app-follower-card')).toHaveLength(4);
    expect(main?.querySelectorAll('app-metric-card')).toHaveLength(8);
    expect(textOf(main)).toContain('Overview - Today');
    expect(textOf(host.querySelector('footer'))).toContain('Coded by 1t1sCooL');
  });

  it('switches between dark and light theme and remembers the choice', async () => {
    const { host, fixture } = await renderComponent(DashboardPage);
    const toggle = host.querySelector<HTMLButtonElement>('button[role="switch"]');
    if (!toggle) throw new Error('theme switch not rendered');

    expect(toggle.getAttribute('aria-checked')).toBe('true');

    toggle.click();
    await fixture.whenStable();
    expect(root.getAttribute(THEME_ATTRIBUTE)).toBe('light');
    expect(toggle.getAttribute('aria-checked')).toBe('false');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');

    toggle.click();
    await fixture.whenStable();
    expect(root.getAttribute(THEME_ATTRIBUTE)).toBe('dark');
    expect(toggle.getAttribute('aria-checked')).toBe('true');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });

  it('starts in light mode when the boot script resolved a light theme', async () => {
    root.setAttribute(THEME_ATTRIBUTE, 'light');
    const { host } = await renderComponent(DashboardPage);

    expect(host.querySelector('button[role="switch"]')?.getAttribute('aria-checked')).toBe('false');
  });
});
