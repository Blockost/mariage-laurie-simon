# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page wedding website for Laurie & Simon (wedding: July 17, 2027, Domaine de la mairie de Fuilla). Built with Angular 22: **zoneless** change detection (no `zone.js` dependency), standalone components, `signal`/`input()`/`output()`-based APIs, SSR via Angular SSR + Express used for **prerendering only** (see Deployment). Many texts in `public/i18n/en.json` are still lorem-ipsum placeholders.

## Commands

- `npm start` / `ng serve` — dev server at `http://localhost:4200/` (`development` configuration).
- `ng build` — production build to `dist/mariage-laurie-simon/` (`browser/` + `server/`). `npm run watch` for a watched dev build.
- `ng test` — unit tests via the Vitest-based Angular runner (`@angular/build:unit-test`, jsdom). Single file: `ng test --include src/app/app.spec.ts`. Non-watch run: `ng test --watch=false`.
- `npm run serve:ssr:mariage-laurie-simon` — run the built Express server locally (after `ng build`). Only useful for local checks; it is not what production runs.
- No e2e framework, no linter. Prettier is installed but has no npm script (`npx prettier --write <files>`).

## Deployment (GitHub Pages — static only)

`.github/workflows/deploy-pages.yml` runs on every push to `main` (and manually): `npm ci` → `ng build --configuration production --base-href /mariage-laurie-simon/` → publishes **only `dist/mariage-laurie-simon/browser`** (with `.nojekyll`) to GitHub Pages. Node 26 in CI.

Consequences for any change:
- **No server at runtime.** `src/server.ts` and any Express/REST endpoint never run in production. Anything dynamic (RSVP, forms, guest lookups) must be done client-side or via a third-party service.
- **Every route must be prerenderable** (`app.routes.server.ts` uses `RenderMode.Prerender` for `**`; don't switch routes to `RenderMode.Server`). Route params need `getPrerenderParams`.
- **Paths must be relative** — the site lives under `/mariage-laurie-simon/`. Use `images/foo.webp`, `i18n/`, never a leading `/`. In-page navigation uses `#fragment` hrefs.
- **Search engines are blocked on purpose** (`public/robots.txt` disallows all; `index.html` has `noindex, nofollow`). Don't remove these.

## Architecture

```
src/
  index.html                 # <noscript> fallback for reveal-on-scroll, noindex meta
  environments/              # environment.ts (production/guests), environment.development.ts (ng serve), environment.model.ts (shared `Environment` interface)
  styles.scss                # @font-face, global resets, .reveal-on-scroll styles
  styles/_theme.scss         # design tokens (colors, fonts, spacing, breakpoint, z-index)
  styles/_animations.scss    # shared @keyframes
  assets/fonts/              # Cinzel, Pinyon Script, Glacial Indifference (Manrope present but unused)
  app/
    app.routes.ts            # '' -> Home (only route)
    content/home-content.ts  # HOME_CONTENT: typed translation keys for the whole page
    content/accommodations.ts # ACCOMMODATIONS: language-independent data (names, addresses, links) + helpers
    content/sections.ts      # SECTION_IDS, SectionVisibility, SECTIONS_CONFIG token (section toggles)
    pages/home/
      home.html              # nav-bar, hero, sections (in order), footer
      nav-bar/               # fixed desktop nav + mobile bar/drawer; nav-links/ child
      hero/  footer/
      sections/              # our-story (always shown, not toggleable), location, event-details, accommodations, dress-code, faq, coming-soon (placeholder)
    shared/
      accordion/             # a11y accordion (used by FAQ)
      language-switcher/     # switcher component, LanguageService, supported-languages.ts
      reveal-on-scroll.ts    # appRevealOnScroll directive
public/
  i18n/{en,fr,es-ct}.json    # translations, loaded at runtime over HTTP
  images/                    # served as-is (referenced as images/...)
```

- **Config split**: `app.config.ts` (browser providers: router, hydration, HttpClient, ngx-translate) is merged with `app.config.server.ts` (`provideServerRendering`) via `mergeApplicationConfig`. Keep browser-only vs. server-only providers in their respective files. `main.ts` / `main.server.ts` don't need touching.
- **SSR safety rule**: code runs during prerendering, so `window`, `document`, `localStorage`, `IntersectionObserver`, etc. may only be touched inside `afterNextRender` (and cleanups registered from it) or in user-event handlers. See `NavBar`, `RevealOnScroll`, `LanguageService`. Under zoneless, use `afterNextRender` (with an `injector` when called outside the constructor) rather than `setTimeout`/`requestAnimationFrame` to wait for DOM updates — see `LanguageSwitcher.open()`.
- **Adding a home-page section** touches all of:
  1. `pages/home/sections/<name>-section/` component (`.ts/.html/.scss/.spec.ts`), importing `TranslatePipe` and `RevealOnScroll`.
  2. Template root: `<section class="<name>-section" id="<name>" appRevealOnScroll>` → `<div class="section-inner">` → `.section-title`, then content. Global `section[id]` already gets `scroll-margin-top` for the fixed nav.
  3. Keys in `HOME_CONTENT` (+ its `HomeContent` interface) and in `en.json`.
  4. Its id in `SECTION_IDS` (`content/sections.ts`, page order) and a state in **both** `src/environments/environment*.ts` files (the `Record` type makes a missing one a compile error).
  5. An entry in `sectionNavItems` in `nav-bar.ts` (`fragment` must equal the section `id`).
  6. An entry in `$section-surfaces` (`styles/_theme.scss`: background, title, text colors); the section's own SCSS reads its background and title color via `theme.section-surface('<id>', …)`, and the coming-soon placeholder reuses them.
  7. A `@switch (sections['<id>'])` block in `home.html`, in page order, with a `'visible'` case (the section) and a `'coming-soon'` case (`<app-coming-soon-section sectionId="<id>" [title]="…title key" />`).
- **Our story section** (`sections/our-story-section/`) comes right after the hero and is always rendered: it is not in `SECTION_IDS` or the environment files, and its nav link is always shown (like Home). Its `::before` draws a gradient over the bottom of the hero into its `$color-charcoal` background, so the two join without a seam; for that reason `appRevealOnScroll` sits on its `.section-inner`, not on the `<section>` (a moving section would move the fade too).
- **Section toggles** (build-time, rebuild to change): each section is `'visible'`, `'coming-soon'` (placeholder with the real title + `comingSoon.message`, nav link kept) or `'hidden'` (not rendered, nav link removed). Values live in `src/environments/environment.ts` (production / GitHub Pages) and `environment.development.ts` (swapped in by `fileReplacements` for the `development` configuration, i.e. `ng serve`; keep it all-visible). Components inject `SECTIONS_CONFIG`, never `environment` directly; specs override that token. Preview the guest view with `ng serve --configuration production`. Hidden sections' texts are still in the public `i18n/*.json` (accepted).

## Styling

- Always use tokens from `src/styles/_theme.scss` (`@use '../../styles/theme'` with the right relative depth → `theme.$color-sage`, `theme.$spacing-md`, `theme.$breakpoint-mobile`, …) rather than hardcoded colors, fonts, spacing or z-indexes. Palette is literal OKLCH values from the approved design ("forest": ink/sage/gold/cream). Primary accent is sage `#8d9f88` (`$color-sage`) — buttons are sage with cream text (low contrast, 2.6:1, but tested and approved by the user).
- Fonts: headings `Cinzel`, script accents `PinyonScript`, body `Glacial Indifference` — via `theme.$font-family-*`.
- Mobile breakpoint is `550px` (`theme.$breakpoint-mobile`).
- Respect `prefers-reduced-motion` for any new animation (as `RevealOnScroll` and `styles.scss` do).
- Component style budget: warning at 4 kB, error at 8 kB per component (production build). `nav-bar.scss` and `hero.scss` are already ~2.5–3 kB; move shared rules to global styles or partials rather than growing them.
- Components generated with `ng generate component` default to SCSS — keep it that way.

## Internationalization (i18n)

Wired via `@ngx-translate/core` + `@ngx-translate/http-loader` (`provideTranslateService` in `app.config.ts`, `lang`/`fallbackLang` = `DEFAULT_LANGUAGE` (`fr`, from `supported-languages.ts`), loading `i18n/{lang}.json`). **No user-facing text may be hardcoded in a component or template** — every string (labels, titles, `alt`/`aria-label`, etc.) goes through a translation key. This applies to all future work.

- **Pattern**: content lives in a typed object (`HOME_CONTENT` in `src/app/content/home-content.ts`) whose leaf values are translation *keys* (e.g. `'location.title'`), not text. Components expose `protected readonly content = HOME_CONTENT.xxx;` and templates use the pipe: `{{ content.title | translate }}`, `[alt]="content.photoAlt | translate"`.
- **Key naming**: dotted path matching the object structure (`couple.names`, `dressCode.wearTitle`). Arrays of primitives use numeric-index keys (`dressCode.doList.0`) — in the JSON they are real arrays, resolved by index. Arrays of objects (FAQ items, schedule) use a semantic slug per item (`faq.items.plusOne.title`, `eventDetails.schedule.ceremony.name`).
- **Non-text data also lives in translations**: e.g. `location.mapUrl`, the venue's proper name. Keep following this. **Exception**: the accommodations list (`content/accommodations.ts`) keeps names, addresses, phone numbers and URLs as plain TS data, because they're identical in every language. Only its labels (types, travel time, link texts) are translation keys.
- **Reusable components** that render arbitrary text (e.g. `shared/accordion/`) apply the `translate` pipe internally and take translation keys as inputs.
- **`public/i18n/en.json` is the source of truth** — add every new key there with real English text in the same change that introduces it.
- **`fr.json` and `es-ct.json` (Catalan) must always match `en.json`, key for key.** Any change that adds, renames, removes or rewrites an English string updates both other files in the same change. `src/app/content/translations.spec.ts` enforces this: same keys in all three files, no blank values, and every `HOME_CONTENT` key present in `en.json`. When unsure how to phrase something in French, ask the user.
  - French style: address guests with **vous**; "Cocktail Hour" → "Vin d'honneur"; section titles "Liste de mariage", "Dress code", "FAQ"; times as `15h00`; proper names, addresses and URLs stay as in English. Lorem-ipsum placeholders are copied as-is until real English text replaces them.
  - Catalan: translate from the French. The user is not a native speaker, so don't ask them about Catalan wording; translate as well as possible and log every doubt as a numbered question in `docs/catalan-review.md` (and add the new keys to its table), for review by a native speaker. Current choices, pending that review: standard Catalan, times as `15.00 h`, "Aperitiu", "Llista de noces", "Codi de vestimenta", "Preguntes freqüents". Same rules as French for proper names, URLs and lorem ipsum.
- If a translation is ever missing at runtime, French is shown (`fallbackLang`).
- **Language switcher**: `shared/language-switcher/`, rendered in the desktop nav and the mobile drawer (`nav-bar.html`). `supported-languages.ts` is the single place to add a language (flag from `country-flag-icons/string/3x2` + `{ code, nativeName, flagSvg, langTag }`, where `langTag` is the BCP 47 primary subtag used for `<html lang>` and browser matching, e.g. `es-ct` → `ca`; with a matching `public/i18n/{code}.json`). Current, in picker order: `fr`, `en`, `es-ct`. **Exception to the no-hardcoded-text rule**: `nativeName` ("English", "Français", "Català") is literal and never translated.
- **Default language & detection**: French is the default; the prerendered HTML is French (`index.html` has `lang="fr"`). After first render, `LanguageService` (`providedIn: 'root'`) picks: the saved manual choice (`localStorage` `preferredLang`) if supported → else the first supported entry of `navigator.languages` (matched on primary subtag; `es` is *not* Catalan) → else French. Only manual choices are persisted. An `effect` keeps `<html lang>` in sync with the current language. Known limitation: non-French visitors briefly see French before the switch.

## Testing

- Every component/directive/service has a co-located `.spec.ts` (Vitest globals: `describe`, `it`, `expect`, `vi`). Keep it that way for new code.
- Any component using `TranslatePipe` needs `provideTranslateService({})` in its `TestBed` providers. With no loader, keys render unchanged, so assertions compare against `HOME_CONTENT` key strings.
- `src/test-setup.ts` (wired via `angular.json` → `test.options.setupFiles`) polyfills what jsdom lacks: `matchMedia`, `IntersectionObserver` (no-op), and `localStorage` (in-memory, since jsdom throws for opaque origins). Specs can override with `vi.stubGlobal` when they need specific behavior.
- jsdom has no real scrolling: set `window.scrollY` / `innerHeight` with `Object.defineProperty` and dispatch a `scroll` event (see `nav-bar.spec.ts`).
- Code inside `afterNextRender` only runs once a component renders — test services that use it through a small host component (see `language.service.spec.ts`).

## Working with Claude Code

- During planning, be thorough about asking clarifying questions rather than assuming. Actively look for corner cases, ambiguous requirements, and unstated constraints (e.g. breakpoints, URL structure, a11y/close/interaction behavior, static-hosting limits) and surface them via questions before committing to a plan.
- Challenge the user's stated approach when a better one exists for UX, correctness, or maintainability — don't just implement the first framing given. Push back with the tradeoff, then let the user decide.

## Conventions

- Style: 2-space indent, single quotes, 100-char print width (`.prettierrc`, `.editorconfig`).
- TypeScript is strict; keep the `tsconfig.app.json` / `tsconfig.spec.json` split (app vs. test code).
- Accessibility basics only: proper landmarks/headings, Escape closes overlays. **Don't add `aria-*` attributes** (`aria-label`, `aria-hidden`, `aria-expanded`, …) in new code, translations or specs: the site is for a small, known audience, and keeping the code simple wins. Existing ones (accordion, drawer, language listbox) stay as they are; don't spend effort extending or testing them.
- **Comments in TypeScript are JSDoc only** (`/** ... */`), placed on the declaration they describe (class, constructor, method, property, const, function). No `//` or `/* */` comments in `.ts` files — including specs and inline notes inside function bodies (use a one-line `/** ... */` there if a note is truly needed). File-level notes use `/** @file ... */`. SCSS files keep using `//` comments.
