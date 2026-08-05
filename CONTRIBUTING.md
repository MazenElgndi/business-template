# Contributing to this template

This is a reusable **template** — changes here affect every future
client project built from it. If you're customizing a specific client's
copy instead, see `README.md`'s "عايز تحوّله لحاجة تانية؟" section
instead; almost none of that belongs here.

## Adding a new page

1. Create `src/pages/YourPage.jsx`. Keep it simple — it should read its
   content from `src/site.config.js`, not hardcode copy.
2. Add a `<Route>` for it in `src/App.jsx`, **before** the
   `<Route path="*">` line (that one must stay last, or it swallows every
   path after it).
3. Add it to `site.config.js`'s `nav` array so it appears in the
   header/footer and gets picked up automatically by `site-meta-plugin.js`
   for `sitemap.xml`.

## Adding a new shared component

Put it in `src/components/`. If it needs an icon, see below rather than
reaching for an emoji or a new icon-library dependency.

## Adding a new icon

`src/components/icons.jsx` is a small inline-SVG registry — no icon
library dependency. Follow the existing shape (24×24 viewBox,
stroke-based, sized/colored via `currentColor`) and register it in the
`icons` map at the bottom of the file. Reference it by that key from
`site.config.js`'s `services[].icon`.

## Before opening a PR against this template

- `npm run lint` — must be clean (0 errors, 0 warnings).
- `npm test` — must pass. Add a test if you touched shared infrastructure
  (anything in `src/components/`, `site-meta-plugin.js`, or similar) —
  not page content, which is meant to change per client and isn't tested
  at the template level (see `test/` for what's already covered and why).
- `npm run build` — must succeed.
- `npm run typecheck` — should stay clean for any file that already has
  `// @ts-check` at the top. Adding the pragma to a new file is welcome,
  but budget time to fix what it surfaces.
- If you touched a dependency, re-run `npm audit` and update
  `SECURITY-NOTES.md` if the finding set changed.
- Update `CHANGELOG.md` with what changed and why.
