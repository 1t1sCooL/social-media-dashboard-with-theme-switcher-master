# Frontend Mentor - Social media dashboard with theme switcher solution

This is a solution to the [Social media dashboard with theme switcher challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/social-media-dashboard-with-theme-switcher-6oY8ozp_H). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Development](#development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Toggle color theme to their preference

### Screenshot

| Desktop — dark                                 | Desktop — light                                  |
| ---------------------------------------------- | ------------------------------------------------ |
| ![Desktop dark](./screenshot-desktop-dark.webp) | ![Desktop light](./screenshot-desktop-light.webp) |

| Mobile — dark                                | Mobile — light                                 |
| -------------------------------------------- | ---------------------------------------------- |
| ![Mobile dark](./screenshot-mobile-dark.webp) | ![Mobile light](./screenshot-mobile-light.webp) |

### Links

- Solution URL: [Vercel](https://social-media-dashboard-with-theme-switcher-master.vercel.app/)
- Live Site URL: [mmalabugin.ru/SocialMediaDashboardWithThemeSwitcher](https://mmalabugin.ru/SocialMediaDashboardWithThemeSwitcher/)

## My process

### Built with

- **[Analog 3](https://analogjs.org/)** — this challenge's new framework: the Vite-based meta-framework for **Angular 22**. `@analogjs/platform` wires the Angular compiler into Vite 8 (`@analogjs/vite-plugin-angular`) and adds a [Nitro](https://nitro.build/) server layer (`@analogjs/vite-plugin-nitro`). With `ssr: true`, `prerender.routes: ['/']` and `nitro({ static: true })` the build renders `/` once on the server and writes plain files to `dist/analog/public`, which Vercel and nginx serve as-is.
- **Prerender + non-destructive hydration.** The HTML already contains the full dashboard; `provideClientHydration(withEventReplay())` makes Angular reuse those DOM nodes instead of re-creating them, and replays clicks that happen before the bundle has booted.
- **Zoneless Angular with signals.** No `zone.js`: `provideZonelessChangeDetection()`, signal `input()`s, `computed()` and a signal-based `ThemeStore`. Every component is `OnPush` (enforced by ESLint), so change detection only runs where a signal actually changed.
- **No router.** One page, so `main.server.ts` calls `renderApplication` from `@angular/platform-server` directly instead of Analog's file router. `@angular/router` never ships, and the app works under any Vite `base` without a `<base href>`.
- **Theme switching without a flash.**
  - A tiny ES5 script at the top of `<head>` picks the theme before the first paint: saved choice → `prefers-color-scheme` → dark. It sets `<html data-theme>`.
  - All colours are CSS custom properties switched by that attribute — including the knob position (`--toggle-knob-shift`) — so the prerendered page is already correct for both themes before Angular hydrates.
  - `ThemeStore` reads the attribute, toggles it and persists the choice in `localStorage` (errors from disabled storage are swallowed).
  - The script is generated from the same constants as `resolveTheme()`; a unit test checks that `index.html` contains exactly that script, and a jsdom test runs it against every stored/system combination and compares it to `resolveTheme()`.
- **FSD.**
  - `shared` — number formatting, safe storage, the trend type, `TrendIndicator` (up/down arrow + accessible “Up/Down” text), test helpers
  - `entities` — `platform` (icon + label), `follower-stat` (data + `FollowerCard`), `overview-metric` (data + `MetricCard`)
  - `features/theme-switch` — pure theme model, boot script, `ThemeStore`, `ThemeToggle`
  - `widgets` — `dashboard-header`, `follower-stats`, `today-overview`, `site-footer`
  - `pages/dashboard`, `app` (root component, configs, global styles)
- **Accessibility.** `header` / `main` / `footer` landmarks, one `h1`, labelled sections (a visually hidden heading for the follower cards), lists for the card grids. The theme control is a `button role="switch"` with `aria-checked` and a real `<label for>` — clicking “Dark Mode” toggles it too. Platform icons have their names as `alt`; the coloured arrows have visually hidden “Up/Down” text.
- **Pixel matching by measurement.** Card grid, text rows, the toggle and the top background band were measured in the JPG designs and Playwright screenshots with Pillow; desktop matches within 1 px on both themes, mobile within 1–2 px. Hover colours were sampled from the active-state designs.
- **Performance.** ~63 kB gzip for HTML + CSS + JS (most of it is the Angular runtime) plus a 25 kB font. Inter is subset to Latin‑1, pinned to `opsz` 14 and `wght` 400–700 as one variable woff2 with `preload` + `font-display: optional`. The design's SVG icons are imported through Vite and inlined as data URIs — no extra requests and no duplicate gradient `id`s from the Instagram icon. Hashed assets are cached as immutable in nginx and on Vercel.
- Desktop-first CSS with `em` media queries, logical properties, `rem` sizes, and transitions only inside `@media (prefers-reduced-motion: no-preference)`.
- **Tests:** Vitest 5 via `@analogjs/vitest-angular`, in three projects — `unit` (node: formatting, storage, theme model, data, the `index.html` boot script), `components` (jsdom + Angular `TestBed`, zoneless: every component, the store, the boot script and an integration test of the whole page switching themes) and `ssr` (node: the real `main.server` render). 72 tests, plus ESLint (`angular-eslint` incl. template accessibility rules) and `ngc --noEmit` with strict templates.

### What I learned

- **Analog ≈ Angular CLI on Vite.** `angular.json` isn't needed for building: `vite build` runs the Angular compiler, the client build, the SSR build and the Nitro prerender in one go.
- **`main.server.ts` is just a function.** Nitro calls the default export as `(url, document) => Promise<string>`, so `renderApplication` from `@angular/platform-server` is enough when there is no router.
- **Vitest and partially compiled libraries.** Component tests get the compiler from the TestBed setup; the SSR project needs `import '@angular/compiler'` in its own setup file, because Angular packages in `node_modules` are not linked there.
- **Zoneless change detection is scheduled.** After a click the DOM updates on the next scheduler tick, not synchronously — tests should `await fixture.whenStable()` (and browser checks should wait a frame) before asserting.
- **Vite rewrites public URLs for `base`** in `index.html` and in CSS `url()`, so the font and favicon paths stay `/fonts/...` in the source on both deploy targets.

### Continued development

- Animate the theme change with the View Transitions API (inside `prefers-reduced-motion: no-preference`).
- Load real numbers from an API with Analog's server routes and keep the prerendered page as the fallback.

### Useful resources

- [Analog docs](https://analogjs.org/docs) — [static site generation](https://analogjs.org/docs/features/server/static-site-generation) and [Vitest](https://analogjs.org/docs/features/testing/vitest).
- [Angular: hydration](https://angular.dev/guide/hydration) and [zoneless](https://angular.dev/guide/zoneless).
- [WAI-ARIA APG: Switch pattern](https://www.w3.org/WAI/ARIA/apg/patterns/switch/).
- [Feature-Sliced Design](https://feature-sliced.design/).

## Development

```bash
npm install
npm run dev          # Analog dev server (Vite)
npm test             # vitest: unit + components + ssr
npm run lint         # eslint + angular-eslint
npm run typecheck    # ngc (strict templates) + tsc for specs
npm run build        # client + server build, prerender / → dist/analog/public
```

Deploy convention: `main` targets **Vercel** (`base` commented out in `vite.config.ts`). The `deploy` branch sets `base: '/SocialMediaDashboardWithThemeSwitcher/'`; Jenkins builds that branch into an nginx image (Docker Hub `1t1scool/social-media-dashboard-with-theme-switcher-master`) and Kubernetes serves it at `mmalabugin.ru/SocialMediaDashboardWithThemeSwitcher/`.

## Author

- Website - [mmalabugin.ru](https://mmalabugin.ru/)
- Frontend Mentor - [@1t1sCooL](https://www.frontendmentor.io/profile/1t1sCooL)
- Twitter - [@vi_el_mar](https://www.twitter.com/vi_el_mar)
- Telegram - [@ItIsCooL](https://t.me/ItIsCooL)
