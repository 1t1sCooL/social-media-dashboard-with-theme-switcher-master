import { renderComponent, textOf } from '@/shared/lib/testing/render-component';

import { SiteFooter } from './site-footer';

describe('SiteFooter', () => {
  it('renders the attribution with safe external links', async () => {
    const { host } = await renderComponent(SiteFooter);
    const footer = host.querySelector('footer');

    expect(textOf(footer)).toBe('Challenge by Frontend Mentor. Coded by 1t1sCooL.');

    const links = [...(footer?.querySelectorAll('a') ?? [])];
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      'https://www.frontendmentor.io?ref=challenge',
      'https://mmalabugin.ru/',
    ]);
    for (const link of links) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });
});
