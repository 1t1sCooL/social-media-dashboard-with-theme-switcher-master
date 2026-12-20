import type { Platform } from '@/entities/platform';
import type { Trend } from '@/shared/lib/trend';

export interface OverviewMetric {
  readonly id: string;
  readonly platform: Platform;
  readonly label: string;
  readonly value: number;
  readonly change: Trend;
}

export const OVERVIEW_METRICS: readonly OverviewMetric[] = [
  { id: 'facebook-views', platform: 'facebook', label: 'Page Views', value: 87, change: { direction: 'up', value: 3 } },
  { id: 'facebook-likes', platform: 'facebook', label: 'Likes', value: 52, change: { direction: 'down', value: 2 } },
  { id: 'instagram-likes', platform: 'instagram', label: 'Likes', value: 5462, change: { direction: 'up', value: 2257 } },
  {
    id: 'instagram-views',
    platform: 'instagram',
    label: 'Profile Views',
    value: 52_000,
    change: { direction: 'up', value: 1375 },
  },
  { id: 'twitter-retweets', platform: 'twitter', label: 'Retweets', value: 117, change: { direction: 'up', value: 303 } },
  { id: 'twitter-likes', platform: 'twitter', label: 'Likes', value: 507, change: { direction: 'up', value: 553 } },
  { id: 'youtube-likes', platform: 'youtube', label: 'Likes', value: 107, change: { direction: 'down', value: 19 } },
  { id: 'youtube-views', platform: 'youtube', label: 'Total Views', value: 1407, change: { direction: 'down', value: 12 } },
];
