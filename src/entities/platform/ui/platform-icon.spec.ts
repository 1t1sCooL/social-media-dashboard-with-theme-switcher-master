import { renderComponent } from '@/shared/lib/testing/render-component';

import { PLATFORMS } from '../model/platform';
import { PlatformIcon } from './platform-icon';

describe('PlatformIcon', () => {
  it.each(Object.entries(PLATFORMS))('renders the %s icon with its label as alt text', async (platform, meta) => {
    const { host } = await renderComponent(PlatformIcon, { platform });
    const img = host.querySelector('img');

    expect(img?.getAttribute('src')).toBe(meta.icon);
    expect(img?.getAttribute('alt')).toBe(meta.label);
    expect(img?.getAttribute('width')).toBe(String(meta.width));
    expect(img?.getAttribute('height')).toBe(String(meta.height));
  });

  it('updates when the platform input changes', async () => {
    const { host, setInput } = await renderComponent(PlatformIcon, { platform: 'facebook' });
    await setInput('platform', 'youtube');

    expect(host.querySelector('img')?.getAttribute('alt')).toBe('YouTube');
  });
});
