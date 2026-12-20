import { formatCompact, formatThousands } from './format-number';

describe('formatThousands', () => {
  it('groups thousands with commas', () => {
    expect(formatThousands(23_004)).toBe('23,004');
    expect(formatThousands(1_234_567)).toBe('1,234,567');
  });

  it('leaves small numbers untouched', () => {
    expect(formatThousands(87)).toBe('87');
  });
});

describe('formatCompact', () => {
  it.each([
    [87, '87'],
    [1987, '1987'],
    [9999, '9999'],
    [10_000, '10k'],
    [11_000, '11k'],
    [52_000, '52k'],
    [52_999, '52k'],
  ])('formats %i as %s', (value, expected) => {
    expect(formatCompact(value)).toBe(expected);
  });
});
