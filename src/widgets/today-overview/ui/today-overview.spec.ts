import { renderComponent, textOf } from '@/shared/lib/testing/render-component';

import { TodayOverview } from './today-overview';

describe('TodayOverview', () => {
  it('renders the overview heading and eight metric cards', async () => {
    const { host } = await renderComponent(TodayOverview);

    expect(textOf(host.querySelector('h2#overview-title'))).toBe('Overview - Today');
    expect(host.querySelector('section')?.getAttribute('aria-labelledby')).toBe('overview-title');

    const labels = [...host.querySelectorAll('ul > li > app-metric-card h3')].map(textOf);
    expect(labels).toEqual([
      'Page Views',
      'Likes',
      'Likes',
      'Profile Views',
      'Retweets',
      'Likes',
      'Likes',
      'Total Views',
    ]);
  });
});
