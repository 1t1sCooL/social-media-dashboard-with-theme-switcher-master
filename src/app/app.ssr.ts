import render from '../main.server';

const TEMPLATE =
  '<!doctype html><html lang="en"><head><title>SSR</title></head><body><app-root></app-root></body></html>';

describe('server render', () => {
  let html = '';

  beforeAll(async () => {
    html = await render('/', TEMPLATE);
  });

  it('prerenders the full dashboard markup', () => {
    expect(html).toContain('<h1 class="dashboard-header__title"');
    expect(html).toContain('Social Media Dashboard');
    expect(html).toContain('Total Followers: 23,004');
    expect(html.match(/<app-follower-card/g)).toHaveLength(4);
    expect(html.match(/<app-metric-card/g)).toHaveLength(8);
    expect(html).toContain('Overview - Today');
  });

  it('renders the switch in the default dark state and leaves the theme to the boot script', () => {
    expect(html).toMatch(/role="switch"[^>]*aria-checked="true"/);
    expect(html).not.toMatch(/<html[^>]*data-theme/);
  });

  it('includes hydration metadata and inlined component styles', () => {
    expect(html).toMatch(/ngh="\d+"|ng-server-context|ngh=/);
    expect(html).toContain('<style ng-app-id');
  });

  it('renders the attribution footer after main', () => {
    expect(html.indexOf('</main>')).toBeLessThan(html.indexOf('<footer'));
    expect(html).toContain('href="https://www.frontendmentor.io?ref=challenge"');
    expect(html).toContain('href="https://mmalabugin.ru/"');
  });
});
