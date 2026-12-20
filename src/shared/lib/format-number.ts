const COMPACT_THRESHOLD = 10_000;

const thousandsFormatter = new Intl.NumberFormat('en-US');

export const formatThousands = (value: number): string => thousandsFormatter.format(value);

export const formatCompact = (value: number): string =>
  value >= COMPACT_THRESHOLD ? `${Math.floor(value / 1000)}k` : String(value);
