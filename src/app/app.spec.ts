import { renderComponent } from '@/shared/lib/testing/render-component';

import { App } from './app';

describe('App', () => {
  it('renders the dashboard page', async () => {
    const { host } = await renderComponent(App);

    expect(host.querySelector('app-dashboard-page')).not.toBeNull();
    expect(host.querySelector('h1')?.textContent).toBe('Social Media Dashboard');
  });
});
