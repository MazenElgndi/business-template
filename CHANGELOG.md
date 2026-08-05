# Changelog

All notable changes to this template, round by round. See `SECURITY-NOTES.md`
for the full reasoning behind any security-related decision referenced here.

## Round 7 (2026-08-04) — LanguageContext and useReveal didn't exist; built both from scratch

The original score-improvement roadmap's 1.3 named `LanguageContext.jsx`'s
`getInitialLang`/`toggleLang` logic and `useReveal`'s reduced-motion
short-circuit as things to test. Neither file existed anywhere in this
codebase — no i18n, no scroll-reveal, nothing to test. Built both as real
features, not just enough surface to satisfy a test file.

**`src/context/LanguageContext.jsx`** — `getInitialLang()` (localStorage →
browser language → English default, each wrapped so a
private-browsing/storage-disabled error falls through instead of
crashing), `toggleLang()`, persists the choice, syncs `<html lang>`/
`<html dir>` so Arabic actually renders right-to-left through the
browser's own bidi handling (not a hand-mirrored layout — see below).

**`src/i18n/translations.js`** — Arabic translations for UI *chrome* only:
nav, buttons, form labels, headings that live in JSX. Deliberately **not**
`site.config.js`'s content fields (hero copy, service descriptions, about
paragraph, gallery captions) — that's freeform per-client business copy a
freelancer writes once per client; maintaining a parallel Arabic version
of every field, kept in sync by hand forever, would fight
`site.config.js`'s own "change it in one place" design. `nav` is keyed by
route path rather than matching English label text, and every lookup
falls back to the English default if a key is missing — a future page
added to `site.config.js` degrades to showing its English label instead
of breaking.

**`src/hooks/useReveal.js`** — IntersectionObserver-based scroll reveal.
The reduced-motion check happens in `useState`'s lazy initializer, not an
effect, so a `prefers-reduced-motion: reduce` visitor never renders a
hidden first frame — there's no flash to suppress because the "revealed"
state is already true before the first paint. Fails open (reveals
immediately) if `IntersectionObserver` isn't available at all, same
philosophy as the reduced-motion path: never leave content stuck
invisible because of an environment gap.

Wired into `main.jsx` (provider), `Header.jsx` (toggle button, desktop +
mobile), `Footer.jsx`, and all six pages. Server-supplied form validation
messages in `Contact.jsx` (`fieldErrors.*`) are **not** translated — those
come from the backend's Zod schema as English text; text-matching against
that to fake a translation would be fragile and break silently the moment
the backend's wording changes.

**Two real issues found by actually running things, not just reading the
diff:**

1. `eslint-plugin-react-hooks@7`'s newer `react-hooks/refs` rule flagged
   every page storing `useReveal()`'s return value as one object and
   accessing `.ref`/`.isRevealed` through it in JSX — fixed by
   destructuring immediately at the call site (`const { ref, isRevealed
   } = useReveal()`), which is also just the more idiomatic pattern.
2. **The first version of the new `App.test.jsx` had 2 of 3 tests fail** —
   not an app bug, a test-isolation bug: it didn't clear `localStorage`
   between tests, so whichever language a previous test had toggled to
   and persisted carried into the next one, which then looked for a
   button label that wasn't there because the app had silently already
   started in the wrong language. Fixed with a `beforeEach` clearing
   `localStorage` (matching the pattern `LanguageContext.test.jsx` already
   used) and mocking `window.scrollTo` (matching `ScrollToTop.test.jsx`'s
   existing pattern, since mounting the full `App` also mounts the real
   `ScrollToTop`). Re-ran after the fix before trusting it.

Also added `// @ts-check` to `LanguageContext.jsx` — it's literally one of
the two files 5.1 in the original roadmap named for this. Surfaced one
real type error (`Array<string>.includes()` doesn't narrow a `string` to
a literal union in TypeScript, no matter how the array itself is typed) —
fixed with a proper `value is "en" | "ar"` type-predicate function rather
than suppressing the error.

Full verification, in order, each re-run after every fix above (not just
once at the end): `npm run lint` — 0 errors, 0 warnings. `npm test` —
28/28 passing (10 `LanguageContext`, 5 `useReveal`, 3 `App.test.jsx`
end-to-end, 10 pre-existing). `npm run typecheck` — 0 errors. `npm run
build` — succeeds, 57 modules. `npm audit` / `audit-ci` — unchanged, same
one documented `react-router` advisory (no new dependencies were added).
**Not verified and not verifiable here:** the actual RTL rendering and
`dir`-based visual layout in a real browser — confirmed via `<html dir>`
attribute assertions in tests, but no headless Chrome in this sandbox to
confirm it *looks* right, same standing limitation as Lighthouse and the
CSP headers in Round 5/6.

## Round 6 (2026-08-03) — the security-headers file that C5 requires didn't exist

- **Added `public/_headers` (Netlify), a `headers` block in `vercel.json`
  (Vercel), and a `mod_headers` block in `public/.htaccess` (Apache)** —
  same Content-Security-Policy, `X-Content-Type-Options`,
  `X-Frame-Options`, and `Referrer-Policy` on all three, matching the
  three hosts already supported by the SPA-fallback rules from Round 3.
- The policy was written from actually reading the app, not a generic
  template: `style-src` keeps `'unsafe-inline'` because
  `site.themeColor`/`accentColor` are applied via React's inline `style`
  prop across most pages/components (verified with `grep`); `connect-src`
  and `img-src` stay broad (`https:`) for the same reason the original
  roadmap gave — the real backend and image hosts aren't known at
  template time. Full reasoning: `SECURITY-NOTES.md`, "Round 5."
- `npm run lint` — clean. `npm test` — 10/10 passing. `npm run typecheck`
  — 0 errors. `npm run build` — succeeds, and both new header files
  confirmed present in `dist/`. Live CSP enforcement itself is **not**
  verified — no headless browser available here; needs a real check
  after deployment.

## Round 5 (2026-08-03) — the testing/CI infrastructure from Round 4 had never actually been run

- Fixed 4 real bugs found by running it for the first time: a critical
  `npm audit` finding from `vitest@2.1.9` pulling in an old transitive
  `vite`, a peer-dependency conflict between `eslint-plugin-jsx-a11y` and
  `eslint@10` that made `npm ci` fail outright, and a missing
  `@testing-library/dom` peer dependency that broke the one component
  test. Full detail: `SECURITY-NOTES.md`, "Round 4."
- `npm run lint` — clean. `npm test` — 10/10 passing. `npm run typecheck`
  — 0 errors. `npm run build` — succeeds. `npx audit-ci` — passes, back to
  the two already-documented, already-reviewed findings only.

## Round 4 (2026-08-03) — testing, CI/CD, accessibility linting, type-checking

- **Added tests** (`vitest`): `src/components/ScrollToTop.test.jsx` (scroll-to-top
  on mount and on route change) and `test/site-meta-plugin.test.js`
  (placeholder replacement in `transformIndexHtml`, sitemap/robots.txt
  generation). Scoped deliberately to shared infrastructure, not
  per-client page content — see the vitest config in `vite.config.js`.
- **Added CI** (`.github/workflows/ci.yml`): lint → test → build →
  Lighthouse CI → dependency audit, on every push/PR.
- **Added `eslint-plugin-jsx-a11y`** to `eslint.config.js` for
  accessibility linting at lint time.
- **Added Lighthouse CI** (`.github/lighthouserc.json`): asserts
  performance ≥0.85, accessibility ≥0.95 on the built `dist/` output,
  run on GitHub's runners (this needs a real headless Chrome, which
  isn't available in every AI sandbox — see B0 in the build brief).
- **Added `audit-ci.jsonc`**: gates CI's audit step on new high/critical
  findings only, allowlisting the one already-reviewed, documented
  `react-router` advisory from `SECURITY-NOTES.md`.
- **Added Dependabot** (`.github/dependabot.yml`): weekly PRs for npm and
  GitHub Actions dependencies.
- **Added JSDoc type-checking** (`jsconfig.json` + `npm run typecheck`):
  opt-in per file via `// @ts-check` (currently `site.config.js` and
  `site-meta-plugin.js`) — no TypeScript migration, zero runtime change.
- **Added `.editorconfig`** for consistent indentation across editors.
- Documented a Dependabot/audit-cadence expectation and the new test/lint
  commands in `README.md`.

## Round 3 (2026-08-02) — external review findings, fixed and verified

- Added a client-side `<Route path="*">` → `NotFound.jsx`, plus
  `public/_redirects` (Netlify), `vercel.json`, and `public/.htaccess`
  (Apache) — fixes a direct-link/hard-refresh 404 on any page but `/` on
  real static hosting.
- Removed a stray `dir="ltr"` on `Footer.jsx` (inconsistent leftover, no
  other RTL/LTR handling existed elsewhere in the project).
- Replaced raw emoji service icons with a small inline SVG icon set
  (`src/components/icons.jsx`), referenced by key from `site.config.js`.
- Fixed the mobile menu button: `aria-label` and `aria-expanded` are now
  dynamic (previously static), plus `aria-controls` pointing at the menu.
- Added properly associated (`sr-only` + `htmlFor`/`id`) labels to the
  contact form's name/email/message fields — they previously relied on
  `placeholder` text alone.
- Added ESLint (flat config, `eslint-plugin-react-hooks` +
  `eslint-plugin-react-refresh`) and Prettier — no lint/format setup
  existed before this round.

## Round 2 (2026-08-02) — dependency upgrade

- Upgraded `react-router-dom` to `^7.18.2` and `react`/`react-dom` to
  `^19.2.8`. Fully resolves both Round 1 findings.
- New flag introduced by the upgrade: `GHSA-qwww-vcr4-c8h2` — reviewed,
  judged inapplicable to this plain client-rendered SPA, documented in
  `SECURITY-NOTES.md`.

## Round 1 (2026-08-02) — initial template

- Shipped on `react-router-dom@^6.26.0`, flagging 2 moderate `npm audit`
  findings. Both reviewed and left unfixed deliberately — neither
  precondition (SSR, user-input-driven navigation) applied.
