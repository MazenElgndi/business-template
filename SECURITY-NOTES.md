# Security Notes

Last checked: 2026-08-03 (`npm audit`, full output below — unchanged since Round 4; see Round 5 for this session's change, which was additive and doesn't touch dependencies)

## Current `npm audit` status: 0 moderate, 2 high, 0 critical

```
react-router        high   7.12.0 - 8.2.0
react-router-dom     high   >=7.12.0-pre.0
```

## History of this file

**Round 1 (earlier the same day):** template shipped on `react-router-dom@^6.26.0`, flagging 2 moderate findings (open redirect via backslash in `<Link>`/`useNavigate`; arbitrary constructor injection via `deserializeErrors()` in SSR hydration). Both were left unfixed deliberately — neither precondition applied (no SSR, no user-input-driven navigation anywhere in this codebase).

**Round 2 (this update):** upgraded `react-router-dom` to `^7.18.2` and `react`/`react-dom` to `^19.2.8`. This **fully resolves** both Round 1 findings — confirmed by `npm audit` after the upgrade (they no longer appear at all) and by a clean `npm run build` + `npm run dev` on the new versions.

## The new flag — GHSA-qwww-vcr4-c8h2 ("RSC Mode CSRF Bypass")

Upgrading past 7.17.0 introduces a different, currently-open advisory. Same approach as before: verify applicability before deciding, don't just react to the severity label.

- **What it requires:** the advisory's own text scopes this to apps using React Router's _unstable RSC (React Server Components) APIs_.
- **Does this template use them:** no. This is a plain client-rendered SPA (`ReactDOM.createRoot`, `BrowserRouter`, `Routes`/`Route`) — no RSC, no server actions, no `unstable_*` router APIs anywhere in the codebase.
- **Why it's not cleanly fixable right now:** as of this check, `react-router-dom`'s published `latest` (`7.18.2` — what's installed) is still inside the flagged range. The sibling `react-router` package's `latest` (`8.3.0`) carries the actual fix, but `react-router-dom` hasn't republished to match yet. There is currently no `react-router-dom` version that clears this specific advisory.

**Decision: keep `react-router-dom@^7.18.2`, document this flag, don't chase it further right now.** Reasoning: this trades a vulnerability class that a future contributor could silently reintroduce risk into (adding SSR, or wiring user input into navigation — neither requires any special API, easy to do by accident) for one that requires deliberately opting into APIs explicitly labeled `unstable`. That's a safer place to be carrying a documented, currently-inapplicable flag.

This advisory is also allowlisted in `audit-ci.jsonc` (used by CI's audit gate) — if the decision here ever changes, update that file too so CI doesn't silently keep ignoring it.

## What to do if this gets revisited

- Re-run `npm audit` — check whether `react-router-dom` has republished past the current range.
- If this template ever adopts RSC / server actions, re-open this specific advisory and treat it as live, not documentation.
- No action needed for a plain client-rendered use of this template.

## Full verification log (Round 2)

- `npm audit`: 0 moderate, **2 high** (both reviewed above, judged inapplicable, tracked here)
- `npm run build`: succeeded, 52 modules
- `npm run dev`: succeeded, served HTTP 200, Fast Refresh active
- Versions changed: `react-router-dom` 6.26.0 → 7.18.2, `react`/`react-dom` 18.3.1 → 19.2.8

## Round 3 (2026-08-02) — external review findings, fixed and verified

An independent audit of this template plus its backend and the build brief flagged several real gaps here. Fixed and re-tested, not just patched:

- **No SPA fallback route or hosting-level rewrite rules** — a direct link or a hard refresh on any page but `/` would 404 on real static hosting (works locally because Vite's dev/preview servers fall back to `index.html` automatically; production static hosts don't unless told to). Added a client-side `<Route path="*">` → `NotFound.jsx`, plus `public/_redirects` (Netlify), `vercel.json`, and `public/.htaccess` (Apache) so the three most common static hosts all serve `index.html` for unknown paths. Verified: `vite preview` returns `200` (not the server's own 404) for an arbitrary path, and the built JS bundle contains the `NotFound` page's actual text.
- **`Footer.jsx` had a stray `dir="ltr"`** with no other RTL/LTR handling anywhere else in the project — inconsistent leftover, removed. The document already defaults to LTR via `<html lang="en">`.
- **Service icons were raw emoji** (✨🚀🛠️💬) — render inconsistently across operating systems and don't reskin credibly for every business type. Replaced with a small inline SVG icon set (`src/components/icons.jsx`, no new dependency), referenced by key from `site.config.js`.
- **Mobile menu button had a static `aria-label` and no `aria-expanded`** — a screen reader had no way to know the menu's open/closed state. Now both are dynamic, plus `aria-controls` pointing at the actual menu.
- **Contact form fields relied on `placeholder` text with no real `<label>`** — a placeholder disappears the moment you start typing and isn't reliably read as a field name by assistive tech. Added visually-hidden (`sr-only`) labels properly associated via `htmlFor`/`id` for name, email, and message — the honeypot field already had this right, the real fields didn't.
- **No linting or formatting setup at all** — added ESLint (flat config, `eslint-plugin-react-hooks` + `eslint-plugin-react-refresh`) and Prettier. `npm run lint` currently passes clean (0 errors, 0 warnings) across the whole project, including every file added in this round.

All changes re-verified together afterward: `npm run lint` clean, `npm run build` succeeds (54 modules), `npm audit` unchanged (still only the two documented, judged-inapplicable `react-router` findings above — no new ones introduced).

**A refinement to the GHSA-qwww-vcr4-c8h2 note above, from independently re-checking it again during this round:** the advisory's own canonical page is genuinely ambiguous — one reading of its version table suggests `7.18.2` (what's installed) is already patched for the 7.x line; `npm audit`'s actual behavior treats it as still affected, matching what other real projects have independently reported hitting. This isn't fully resolved, just more precisely characterized — the "no action needed for a plain client-rendered use" conclusion still stands regardless of which reading is correct, since applicability (not the version boundary) is what actually matters here.

## Round 4 (2026-08-03) — testing/CI infrastructure had never actually been run; one real critical finding

A prior session added tests, CI, `eslint-plugin-jsx-a11y`, and `tsc` type-checking, but had no code execution available to verify any of it. This round is that first real run.

- **`vitest@2.1.9` pulled in `vite@5.4.21` as a transitive dependency**, separate from and older than the project's actual `vite@^6.4.3` — `npm audit` on the resulting tree showed **1 critical + 3 high + 2 moderate** findings (`vitest` itself critical, plus `vite`/`esbuild`/`vite-node` at older vulnerable versions), on top of the two already-documented `react-router` ones. Fixed by bumping to `vitest@^4.1.10`, whose peer range (`^6.0.0 || ^7.0.0 || ^8.0.0`) matches the vite version already in use — no separate vite resolution needed. Re-audited clean: back to exactly the two documented, reviewed findings.
- **`eslint-plugin-jsx-a11y@6.10.2` (the current latest published release) only declares peer support up to `eslint@^9`** — this project uses `eslint@^10`. `npm ci` (what CI actually runs) failed outright on this before any check could even start. Verified the plugin works correctly regardless (confirmed by deliberately introducing an `<img>` with no `alt` and watching the rule catch it) — the peer range just hasn't been updated yet. Added `.npmrc` with `legacy-peer-deps=true`, with a comment explaining exactly why and when to remove it.
- **`jsconfig.json` vs `tsconfig.json`** — same mistake as the backend template's Round 3 (see that file's `SECURITY-NOTES.md`): `tsc` doesn't read `jsconfig.json` at all. This project actually had it right already (`tsconfig.json`), confirmed by the same inject-a-real-type-error test used on the backend.
- **`@testing-library/react` requires `@testing-library/dom` as a peer**, which was missing from `package.json` entirely — `ScrollToTop.test.jsx` failed with "Cannot find module" before any test in it could run. Added the missing dependency.

Full fresh-install verification after all fixes: `npm run lint` — 0 errors, 0 warnings. `npm test` — 10/10 passing. `npm run typecheck` — 0 errors. `npm run build` — succeeds, 54 modules. `npx audit-ci --config audit-ci.jsonc` — passes, exit code 0, with the one allowlisted advisory explicitly logged (not silently hidden).

## Round 5 (2026-08-03) — no security-headers file existed at all; added one for all three supported hosts

C5 in the build brief requires an actual headers configuration file (CSP, `X-Content-Type-Options`, `X-Frame-Options`/`frame-ancestors`, `Referrer-Policy`) — this project had none. Added one for each of the three static hosts already supported by the SPA-fallback setup from Round 3 (`public/_redirects`, `vercel.json`, `public/.htaccess`), so all three ship the same policy:

- **`public/_headers`** (Netlify).
- **`vercel.json`** — added a `headers` array alongside the existing `rewrites` array. Validated as parseable JSON before and after (`node -e "JSON.parse(...)"`).
- **`public/.htaccess`** — added a `<IfModule mod_headers.c>` block alongside the existing `FallbackResource` line, so hosts without `mod_headers` enabled degrade safely (block is just skipped) instead of failing.

**Before choosing the actual policy, checked what the app really does** rather than shipping a generic template CSP:

- `grep`'d for `style={{`: `site.themeColor`/`site.accentColor` are applied at runtime via React's inline `style` prop across `Hero.jsx`, `Header.jsx`, `Footer.jsx`, `Contact.jsx`, `About.jsx`, `Home.jsx`, and `NotFound.jsx`. This renders as a literal `style="..."` HTML attribute, which a strict `style-src` with no `'unsafe-inline'` would silently block — every page's brand coloring would disappear with no build error and no obvious cause. `style-src 'self' 'unsafe-inline'` is deliberate, not an oversight.
- Checked `Contact.jsx`: the form submits via `fetch(CONTACT_API_URL, ...)` in an `onSubmit` handler, not a native `<form action="...">`. That means the backend call is governed by `connect-src`, not `form-action` — `form-action 'self'` is safe as-is.
- Inspected the actual built `dist/index.html`: `<script type="module" src="...">` and `<link rel="stylesheet" href="...">` only, no inline `<script>` or `<style>` tags — confirms `script-src 'self'` needs no exception, and no `dangerouslySetInnerHTML` exists anywhere in `src/` (`grep` came back empty).
- Confirmed no external fonts/CDN scripts anywhere in `src/`, `index.html`, or `vite.config.js` (only `placehold.co` for gallery placeholders, which is why `img-src` stays broad — see below).

**`connect-src 'self' https:` and `img-src 'self' https: data:` are deliberately broad, same reasoning as the roadmap's original CSP-narrowing recommendation:** the real backend origin (`VITE_CONTACT_API_URL`) isn't known at template time, and gallery images are either the current `placehold.co` placeholders or whatever real host a specific client's photos end up on. Narrowing either now to a guess would silently break the next project that reuses this template with a different backend or image host. Per Section C5: narrow `connect-src` to the real backend origin once it's known, and re-test the live contact form afterward — a CSP violation shows up in the browser console, not in `npm run build`, so this genuinely cannot be verified in a sandbox without a real browser hitting the deployed site.

Full policy shipped (identical across all three files):
```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' https: data:; font-src 'self' data:; connect-src 'self' https:; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
```

Re-verified after adding: `npm run lint` — 0 errors, 0 warnings. `npm test` — 10/10 passing. `npm run typecheck` — 0 errors. `npm run build` — succeeds, 54 modules, and `dist/_headers`/`dist/.htaccess` both confirmed present with the new content (Vite copies `public/` verbatim). `npm audit` — unchanged, still only the one documented `react-router` advisory. **Not verified and not verifiable here:** actual CSP enforcement in a live browser (no headless Chrome in this sandbox) — flagged per B0, needs a real check after deployment, same as Lighthouse in Round 4.
