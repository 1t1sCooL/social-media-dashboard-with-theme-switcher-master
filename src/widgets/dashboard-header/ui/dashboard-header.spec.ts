import { renderComponent, textOf } from '@/shared/lib/testing/render-component';

import { DashboardHeader } from './dashboard-header';

describe('DashboardHeader', () => {
  it('renders the banner with title, formatted total and theme switch', async () => {
    const { host } = await renderComponent(DashboardHeader);
    const header = host.querySelector('header');

    expect(header).not.toBeNull();
    expect(textOf(header?.querySelector('h1'))).toBe('Social Media Dashboard');
    expect(textOf(header?.querySelector('.dashboard-header__total'))).toBe('Total Followers: 23,004');
    expect(header?.querySelector('button[role="switch"]')).not.toBeNull();
  });
});
