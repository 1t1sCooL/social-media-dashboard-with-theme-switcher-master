import { OVERVIEW_METRICS } from './overview-metric';

describe('OVERVIEW_METRICS', () => {
  it('has eight metrics with unique ids', () => {
    expect(OVERVIEW_METRICS).toHaveLength(8);
    expect(new Set(OVERVIEW_METRICS.map((metric) => metric.id)).size).toBe(8);
  });

  it('follows the design order of platforms', () => {
    expect(OVERVIEW_METRICS.map((metric) => metric.platform)).toEqual([
      'facebook',
      'facebook',
      'instagram',
      'instagram',
      'twitter',
      'twitter',
      'youtube',
      'youtube',
    ]);
  });

  it('matches the design labels and trends', () => {
    expect(
      OVERVIEW_METRICS.map(({ label, value, change }) => `${label} ${value} ${change.direction} ${change.value}`),
    ).toEqual([
      'Page Views 87 up 3',
      'Likes 52 down 2',
      'Likes 5462 up 2257',
      'Profile Views 52000 up 1375',
      'Retweets 117 up 303',
      'Likes 507 up 553',
      'Likes 107 down 19',
      'Total Views 1407 down 12',
    ]);
  });
});
