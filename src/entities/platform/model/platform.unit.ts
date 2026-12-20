import { PLATFORMS } from './platform';

describe('PLATFORMS', () => {
  it('describes every platform with a label, icon and intrinsic size', () => {
    expect(Object.keys(PLATFORMS)).toEqual(['facebook', 'twitter', 'instagram', 'youtube']);
    for (const meta of Object.values(PLATFORMS)) {
      expect(meta.label).not.toBe('');
      expect(meta.icon).toMatch(/icon-\w+\.svg|^data:image\/svg\+xml/);
      expect(meta.width).toBe(20);
      expect(meta.height).toBeGreaterThan(0);
    }
  });

  it('keeps the Twitter icon aspect ratio from the design', () => {
    expect(PLATFORMS.twitter.height).toBe(17);
  });
});
