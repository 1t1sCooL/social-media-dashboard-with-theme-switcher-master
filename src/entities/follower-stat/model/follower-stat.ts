import type { Platform } from '@/entities/platform';
import type { Trend } from '@/shared/lib/trend';

export interface FollowerStat {
  readonly platform: Platform;
  readonly handle: string;
  readonly count: number;
  readonly unit: 'Followers' | 'Subscribers';
  readonly today: Trend;
}

export const TOTAL_FOLLOWERS = 23_004;

export const FOLLOWER_STATS: readonly FollowerStat[] = [
  { platform: 'facebook', handle: '@nathanf', count: 1987, unit: 'Followers', today: { direction: 'up', value: 12 } },
  { platform: 'twitter', handle: '@nathanf', count: 1044, unit: 'Followers', today: { direction: 'up', value: 99 } },
  {
    platform: 'instagram',
    handle: '@realnathanf',
    count: 11_000,
    unit: 'Followers',
    today: { direction: 'up', value: 1099 },
  },
  {
    platform: 'youtube',
    handle: 'Nathan F.',
    count: 8239,
    unit: 'Subscribers',
    today: { direction: 'down', value: 144 },
  },
];
