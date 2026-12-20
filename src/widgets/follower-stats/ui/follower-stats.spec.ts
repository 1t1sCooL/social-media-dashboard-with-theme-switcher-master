import { renderComponent, textOf } from '@/shared/lib/testing/render-component';

import { FollowerStats } from './follower-stats';

describe('FollowerStats', () => {
  it('renders a labelled section with one list item per platform', async () => {
    const { host } = await renderComponent(FollowerStats);
    const section = host.querySelector('section');
    const heading = host.querySelector('#followers-title');

    expect(section?.getAttribute('aria-labelledby')).toBe('followers-title');
    expect(heading?.classList).toContain('visually-hidden');
    expect(textOf(heading)).toBe('Followers by platform');

    const cards = [...host.querySelectorAll('ul > li > app-follower-card')];
    expect(cards.map((card) => card.getAttribute('data-platform'))).toEqual([
      'facebook',
      'twitter',
      'instagram',
      'youtube',
    ]);
  });
});
