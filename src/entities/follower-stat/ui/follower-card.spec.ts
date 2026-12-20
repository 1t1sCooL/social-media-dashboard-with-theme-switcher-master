import { renderComponent, textOf } from '@/shared/lib/testing/render-component';

import { FOLLOWER_STATS, type FollowerStat } from '../model/follower-stat';
import { FollowerCard } from './follower-card';

const [facebook, , instagram, youtube] = FOLLOWER_STATS as [FollowerStat, FollowerStat, FollowerStat, FollowerStat];

describe('FollowerCard', () => {
  it('renders handle, count, unit and today trend', async () => {
    const { host } = await renderComponent(FollowerCard, { stat: facebook });

    expect(host.getAttribute('data-platform')).toBe('facebook');
    expect(textOf(host.querySelector('.follower-card__account'))).toBe('@nathanf');
    expect(host.querySelector('.follower-card__account img')?.getAttribute('alt')).toBe('Facebook');
    expect(textOf(host.querySelector('.follower-card__count'))).toBe('1987');
    expect(textOf(host.querySelector('.follower-card__unit'))).toBe('Followers');
    expect(textOf(host.querySelector('app-trend-indicator'))).toBe('Up 12 Today');
  });

  it('compacts counts of ten thousand and more', async () => {
    const { host } = await renderComponent(FollowerCard, { stat: instagram });

    expect(textOf(host.querySelector('.follower-card__count'))).toBe('11k');
  });

  it('shows subscribers and a downward trend for YouTube', async () => {
    const { host } = await renderComponent(FollowerCard, { stat: youtube });

    expect(host.getAttribute('data-platform')).toBe('youtube');
    expect(textOf(host.querySelector('.follower-card__unit'))).toBe('Subscribers');
    expect(host.querySelector('app-trend-indicator')?.getAttribute('data-direction')).toBe('down');
  });
});
