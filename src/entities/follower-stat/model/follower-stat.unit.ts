import { FOLLOWER_STATS, TOTAL_FOLLOWERS } from './follower-stat';

describe('FOLLOWER_STATS', () => {
  it('has one card per platform in design order', () => {
    expect(FOLLOWER_STATS.map((stat) => stat.platform)).toEqual(['facebook', 'twitter', 'instagram', 'youtube']);
  });

  it('matches the design content', () => {
    expect(FOLLOWER_STATS.map(({ handle, count, unit }) => [handle, count, unit])).toEqual([
      ['@nathanf', 1987, 'Followers'],
      ['@nathanf', 1044, 'Followers'],
      ['@realnathanf', 11_000, 'Followers'],
      ['Nathan F.', 8239, 'Subscribers'],
    ]);
  });

  it('marks only YouTube as declining today', () => {
    const declining = FOLLOWER_STATS.filter((stat) => stat.today.direction === 'down');
    expect(declining.map((stat) => stat.platform)).toEqual(['youtube']);
  });

  it('exposes the total from the design', () => {
    expect(TOTAL_FOLLOWERS).toBe(23_004);
  });
});
