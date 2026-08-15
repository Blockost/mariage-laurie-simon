# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Wedding website for Laurie & Simon, built with Angular 22 (zoneless-ready, standalone components, SSR via Angular SSR + Express). The app is a freshly scaffolded Angular CLI project — `src/app/app.routes.ts` has no routes defined yet, so there is no established feature structure to follow yet; use idiomatic Angular 22 conventions (standalone components, `signal`-based state) when adding one.

## Commands

- `npm start` / `ng serve` — run the dev server at `http://localhost:4200/` (uses the `development` build configuration).
- `ng build` — production build, output to `dist/`. `ng build --configuration development` (or `npm run watch` for a watched build) uses the dev configuration instead.
- `ng test` — run unit tests via the Vitest-based Angular test runner (`@angular/build:unit-test`). To run a single test file, pass it directly, e.g. `ng test -- src/app/app.spec.ts`.
- `npm run serve:ssr:mariage-laurie-simon` — run the built SSR server from `dist/mariage-laurie-simon/server/server.mjs` (run `ng build` first).
- No e2e framework is configured.

## Architecture

- **Rendering**: SSR is enabled with `outputMode: "server"` and prerendering (`src/app/app.routes.server.ts` sets `RenderMode.Prerender` for all routes, `**`). Client hydration is enabled via `provideClientHydration()` in `src/app/app.config.ts`. New routes added to `src/app/app.routes.ts` should have a matching entry considered in `app.routes.server.ts` if a different render mode (e.g. `Server` instead of `Prerender`) is needed.
- **Server entry**: `src/server.ts` is an Express app wrapping `AngularNodeAppEngine`; it serves static assets from `dist/.../browser` and falls back to Angular SSR rendering for all other requests. Any custom REST endpoints should be added here (there's a marked placeholder spot before the catch-all handler). Listens on `process.env.PORT` (default 4000).
- **Config split**: `app.config.ts` (browser providers) is merged with `app.config.server.ts` (server-only providers, e.g. `provideServerRendering`) via `mergeApplicationConfig` — keep browser-only vs. server-only providers in their respective files.
- **Bootstrap**: `src/main.ts` (browser) and `src/main.server.ts` (server) are the two entry points; don't need to be touched when adding features/routes.

## Internationalization (i18n)

The site is fully wired for multi-language support via `@ngx-translate/core` + `@ngx-translate/http-loader` (bootstrapped in `src/app/app.config.ts`, loading `public/i18n/{lang}.json` via `provideTranslateService`). **No user-facing text may be hardcoded directly in a component or template file** — every string (including eyebrows, button/link labels, card titles, `alt`/`aria-label` attributes, etc.) must go through a translation key. This applies to all future work, not just the home page.

- **Pattern**: content lives in a typed object (see `src/app/content/home-content.ts`'s `HOME_CONTENT`) whose leaf values are translation *keys* (strings like `'location.title'`), not literal text. Components expose a `protected readonly content = HOME_CONTENT.xxx;` field and templates render it through the `translate` pipe: `{{ content.title | translate }}`. Property bindings need the pipe inside the binding too, e.g. `[alt]="content.photoAlt | translate"`.
- **Key naming**: dotted path matching the object structure the key lives in (`couple.names`, `dressCode.wearTitle`). Arrays of primitives (e.g. `doList`) use numeric-index keys (`dressCode.doList.0`); arrays of objects (e.g. FAQ items, event schedule) use a short semantic slug per item (`faq.items.plusOne.title`, `eventDetails.schedule.ceremony.name`) rather than an index, so keys stay meaningful in the JSON files.
- **New reusable components** (e.g. `src/app/shared/accordion/`) that render arbitrary text should apply the `translate` pipe internally and expect their string inputs to already be translation keys — keeps the component itself simple and consistent with every other content-driven component, rather than pre-resolving translations at the call site.
- **`public/i18n/en.json`** is the source of truth right now — add every new key there with real English text as part of the same change that introduces the key. **`public/i18n/fr.json` is intentionally left as `{}`** until a dedicated translation pass happens later; do not add keys there.
- **Tests**: any component using `TranslatePipe` needs `provideTranslateService({})` in its spec's `TestBed.configureTestingModule({ providers: [...] })` — no loader/lang needed, since the default `TranslateNoOpLoader` treats every key as "missing" and returns the key string unchanged, which matches assertions comparing against `HOME_CONTENT` values (now key strings, not English text).
- **Language switcher**: `src/app/shared/language-switcher/` (rendered in the navbar, both desktop and inside the mobile drawer — see `nav-bar.html`). `supported-languages.ts` is the single place to add a language: import its flag from `country-flag-icons/string/3x2` and add a `{ code, nativeName, flagSvg }` entry — `code` must have a matching `public/i18n/{code}.json`. **Exception to the no-hardcoded-text rule**: `nativeName` values ("English", "Français") are deliberately literal, never run through `translate` — a language's own name must always display in that language regardless of the currently active locale. `LanguageService` (`providedIn: 'root'`) persists the choice to `localStorage` (key `preferredLang`) and restores it on next visit, falling back to `app.config.ts`'s configured `lang`/`fallbackLang` when nothing is saved yet.
- **`localStorage` in tests**: jsdom throws `"localStorage is not available for opaque origins"` in this project's test environment (no real page URL), so `src/test-setup.ts` installs an in-memory polyfill on `window`/`globalThis` when the real one is unusable. Specs can use `window.localStorage` normally — no per-spec mocking needed.

## Working with Claude Code

- During planning, be thorough about asking clarifying questions rather than assuming. Actively look for corner cases, ambiguous requirements, and unstated constraints (e.g. deployment target, breakpoints, URL structure, a11y/close/interaction behavior) and surface them via questions before committing to a plan.
- Challenge the user's stated approach when a better one exists for UX, correctness, or maintainability — don't just implement the first framing given. Push back with the tradeoff, then let the user decide.

## Conventions

- Style: 2-space indent, single quotes, 100-char print width (Prettier config in `.prettierrc`, enforced via `.editorconfig`).
- Components generated with `ng generate component` default to SCSS styles (`angular.json` schematics config) — keep using SCSS for new components.
- TypeScript is strict; keep to the existing `tsconfig.app.json` / `tsconfig.spec.json` split (app code vs. test code).
- Use JSDoc instead of single-line or multi-line comments when possible
