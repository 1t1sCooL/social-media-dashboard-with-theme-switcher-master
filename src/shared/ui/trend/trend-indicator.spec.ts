import { Component, input } from '@angular/core';

import type { TrendDirection } from '@/shared/lib/trend';
import { renderComponent, textOf } from '@/shared/lib/testing/render-component';

import { TrendIndicator } from './trend-indicator';

@Component({
  imports: [TrendIndicator],
  template: `<app-trend-indicator [direction]="direction()">12 Today</app-trend-indicator>`,
})
class Host {
  readonly direction = input<TrendDirection>('up');
}

describe('TrendIndicator', () => {
  it('renders an up trend with a decorative arrow and accessible label', async () => {
    const { host } = await renderComponent(Host);
    const trend = host.querySelector('app-trend-indicator');
    const icon = trend?.querySelector('img');

    expect(trend?.getAttribute('data-direction')).toBe('up');
    expect(icon?.getAttribute('alt')).toBe('');
    expect(icon?.getAttribute('src')).toMatch(/icon-up\.svg|^data:image\/svg\+xml/);
    expect(textOf(trend)).toBe('Up 12 Today');
  });

  it('switches icon, label and direction attribute for a down trend', async () => {
    const { host } = await renderComponent(Host, { direction: 'down' });
    const trend = host.querySelector('app-trend-indicator');

    expect(trend?.getAttribute('data-direction')).toBe('down');
    expect(trend?.querySelector('img')?.getAttribute('src')).toMatch(/icon-down\.svg|^data:image\/svg\+xml/);
    expect(textOf(trend)).toBe('Down 12 Today');
  });
});
