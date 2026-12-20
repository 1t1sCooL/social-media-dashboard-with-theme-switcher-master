export type TrendDirection = 'up' | 'down';

export interface Trend {
  readonly direction: TrendDirection;
  readonly value: number;
}

export const TREND_LABEL: Record<TrendDirection, string> = {
  up: 'Up',
  down: 'Down',
};
