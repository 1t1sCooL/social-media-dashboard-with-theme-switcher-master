/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url';

import analog from '@analogjs/platform';
import angular from '@analogjs/vite-plugin-angular';
import nitro from '@analogjs/vite-plugin-nitro';
import { defineConfig } from 'vite';

export default defineConfig(() => ({
  // base: '/SocialMediaDashboardWithThemeSwitcher/',
  build: {
    target: ['es2022'],
  },
  resolve: {
    mainFields: ['module'],
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  plugins: [
    analog({
      ssr: true,
      prerender: { routes: ['/'] },
    }),
    angular(),
    nitro({ static: true }),
  ],
  test: {
    globals: true,
    reporters: ['default'],
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'node',
          include: ['src/**/*.unit.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'components',
          environment: 'jsdom',
          include: ['src/**/*.spec.ts'],
          setupFiles: ['src/test-setup.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'ssr',
          environment: 'node',
          include: ['src/**/*.ssr.ts'],
          setupFiles: ['src/test-setup-server.ts'],
        },
      },
    ],
  },
}));
