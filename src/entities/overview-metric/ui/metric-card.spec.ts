import { renderComponent, textOf } from '@/shared/lib/testing/render-component';

import { OVERVIEW_METRICS, type OverviewMetric } from '../model/overview-metric';
import { MetricCard } from './metric-card';

const byId = (id: string) => OVERVIEW_METRICS.find((metric) => metric.id === id) as OverviewMetric;

describe('MetricCard', () => {
  it('renders label, platform icon, value and percentage change', async () => {
    const { host } = await renderComponent(MetricCard, { metric: byId('facebook-views') });

    expect(textOf(host.querySelector('h3'))).toBe('Page Views');
    expect(host.querySelector('.metric-card__icon img')?.getAttribute('alt')).toBe('Facebook');
    expect(textOf(host.querySelector('.metric-card__value'))).toBe('87');
    expect(textOf(host.querySelector('app-trend-indicator'))).toBe('Up 3%');
  });

  it('compacts large values', async () => {
    const { host } = await renderComponent(MetricCard, { metric: byId('instagram-views') });

    expect(textOf(host.querySelector('.metric-card__value'))).toBe('52k');
  });

  it('marks a negative change', async () => {
    const { host } = await renderComponent(MetricCard, { metric: byId('youtube-views') });
    const trend = host.querySelector('app-trend-indicator');

    expect(trend?.getAttribute('data-direction')).toBe('down');
    expect(textOf(trend)).toBe('Down 12%');
  });
});
