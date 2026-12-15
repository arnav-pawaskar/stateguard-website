# StateGuard — marketing site

Marketing site for [StateGuard](https://github.com/dood1ebyte/stateguard): safe
retries for MCP tool calls. Live at https://stateguard.vercel.app.

## Source of truth

Every factual claim, number, command and code sample on the site comes from the
product repo's `README.md` and `docs/start/*.md`. If a fact is not there, it is
not on the site. Copy lives in `src/data/content.js`; the header comment there
lists the wording rules (no "exactly once", no "guaranteed", every number
labelled as coming from controlled tests). Fast-changing details — versions, test
counts, benchmark tables — are linked on GitHub rather than copied.

## Stack

React 19 + Vite, prerendered to static HTML at build time. Plain CSS with custom
properties — no CSS framework, no component library, no runtime dependencies
beyond React.

```bash
npm install
npm run dev      # http://localhost:5173 (client-rendered)
npm run build    # → dist/, every route prerendered
npm run preview
```

## Layout

```
index.html              <head> (meta for "/"), Google Fonts, theme-init.js
public/
  theme-init.js         pre-paint theme script (a file, so the CSP needs no hash)
  og.png                1200×630 social image (source: scripts/og/)
scripts/
  prerender.mjs         build step: route HTML + sitemap.xml
  og/                   og.html + render.cjs to regenerate og.png
src/
  config/install.js     THE install source — every snippet reads it
  constants.js          site origin, GitHub URLs, routes
  routes.js             per-route <title> / description
  main.jsx              client entry (hydrates prerendered HTML)
  entry-server.jsx      render(path) for the prerender step
  App.jsx               theme state, route switch, nav/footer shell
  router.jsx            small client-side router
  context.jsx           reduced-motion, clipboard and interval helpers
  data/content.js       all product copy
  pages/                Landing, Docs (link hub), Suggest ("Tell us what happened")
  components/           one file per section, plus CodeCard/InstallBox/Logo/Reveal
  styles/               tokens.css, base.css, one file per area
```

## Installing StateGuard: one constant

`pip install sguard` from PyPI installs 0.1.0, which has no relay, so every
command on the site installs from GitHub. That source is written down once, in
`src/config/install.js`. When 0.2.0 is on PyPI, set `PUBLISHED_ON_PYPI = true`:
every snippet switches to `uvx --from sguard …` / `pip install "sguard[pydantic]"`
and the "install from GitHub" note disappears.

## Prerendering

`npm run build` runs three steps: the client build, an SSR build of
`src/entry-server.jsx`, then `scripts/prerender.mjs`, which renders `/`, `/docs`
and `/suggest` into `dist/…/index.html` with each route's own `<title>`,
description, canonical and `og:` values, and writes `dist/sitemap.xml`. Crawlers
and link previews get real text; the browser hydrates it.

Hydration has to match the server output exactly, so anything that depends on the
browser (stored theme, `prefers-reduced-motion`) starts from the server's value and
corrects itself in a layout effect, before first paint.

## Routing

Three routes, listed in `src/routes.js` and resolved by `src/router.jsx`. Unknown
paths render the landing page (the host's catch-all rewrite serves it).
`RouteLink` navigates client-side but keeps a real `href`. In-page anchors (`#how`,
`#try`) are rewritten to `/#how` by `useAnchor()` off the landing page.

Hosting: `vercel.json` rewrites `/docs` and `/suggest` to their prerendered files
and everything else to `/index.html`. `public/_redirects` does the same fallback
for Netlify / Cloudflare Pages.

## Theming and contrast

`data-theme` (`light` | `dark`) lives on `<html>`; light is the default, the choice
persists to `localStorage`, and `public/theme-init.js` applies it before first
paint.

**Code surfaces stay dark in both themes.** Text on `--code-bg` must use the
code-scoped tokens (`--code-fg`, `--code-fg-2`, `--code-accent`, `--code-red`,
`--code-green`, `--code-border*`), never the theme-flipping ones — the light
theme's values are tuned for light backgrounds and fail contrast on dark.

All pages pass an axe-core WCAG 2 A/AA audit in both themes at 1440px and 390px.

The logo mark's bar reads `--accent` / `--accent-2`. `public/favicon.svg` inlines
both palettes itself, so **a token change has to be mirrored there by hand.**

## Motion

`prefers-reduced-motion: reduce` is honoured twice: CSS kills every animation, and
`MotionProvider` stops the JS loops (the hero's call animation stays on one
outcome; its two buttons still switch it). Without JavaScript, a `<noscript>` style
shows all content.

## Content Security Policy

`script-src 'self'` with no hashes and no `'unsafe-inline'`: the only non-module
script is `public/theme-init.js`. No frames are allowed (`frame-src 'none'`); the
old embedded Google Form is now a plain link.
