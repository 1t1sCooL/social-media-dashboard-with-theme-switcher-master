import { readFileSync } from 'node:fs';

import { createThemeBootScript } from './theme-boot';

const indexHtml = readFileSync(new URL('../../../../index.html', import.meta.url), 'utf8');

describe('index.html theme boot script', () => {
  it('inlines exactly the generated boot script', () => {
    expect(indexHtml).toContain(`<script>${createThemeBootScript()}</script>`);
  });

  it('runs before any stylesheet or module script', () => {
    const scriptAt = indexHtml.indexOf('<script>');

    expect(scriptAt).toBeGreaterThan(-1);
    expect(scriptAt).toBeLessThan(indexHtml.indexOf('rel="stylesheet"'));
    expect(scriptAt).toBeLessThan(indexHtml.indexOf('type="module"'));
  });
});
