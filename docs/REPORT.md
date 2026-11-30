# Build and verification report

Date: 2026-11-30 · Branch: `claude/trusting-hopper-wjdnn4` · Scope: owner review only (no PR, merge, deploy, DNS, analytics or external messaging)

## Repository state at start

The selected repository `i-chehab/iyc-demo-center` had **no commits** locally or on the remote (`git ls-remote` returned nothing). The project was initialised from scratch on the assigned branch. No prior work existed to preserve, and no other repository was read or modified.

## Stack choice

Static-export Next.js 16.4.6 + React 19.3.1 + TypeScript 5.9.3, with exact pinned versions and a committed `package-lock.json`.

- TypeScript 7.x was the npm `latest` tag, but 5.9.3 was chosen as the conservative, known-compatible line for Next.js 16.
- Playwright is pinned to 1.63.0 to match the Chromium build preinstalled in this environment.
- No backend, database, UI library or 3D engine is used.

## Results

All of these were run in this session on the final code:

| Check | Command | Result |
|---|---|---|
| Frozen install | `npm ci` | **Pass** (0 vulnerabilities reported by npm) |
| Catalogue gate | `npm run validate:catalogue` | **Pass**: 12 items, 0 approved images, 0 launchable demos, 0 approved hosts |
| Lint | `npm run lint` | **Pass** (0 errors, 0 warnings). Two files carry a justified `no-html-link-for-pages` disable, because their links cross root layouts and need a full page load. |
| Typecheck | `npm run typecheck` | **Pass** |
| Unit tests | `npm run test:unit` | **Pass: 34/34** |
| Production build | `npm run build` | **Pass**: 36 static pages exported |
| Payload budget | `npm run measure` | **Pass**: max 139.4 KB gzip (budget 250 KB) |
| Browser tests | `npm run test:e2e` | **Pass: 68/68** (Chromium only) |

No test was skipped, weakened or deleted to reach green. During development the suites caught and led to fixes for:

- an Arabic search bug: NFKD decomposition left a combining hamza, so `أثاث` didn't match `اثاث`;
- a language-switch gap: an English query carried to the Arabic page matched nothing, so keywords are now searched in both languages;
- a test-tooling issue: port 4190 is on browsers' blocked-port list, so the screenshot script now uses 4321.

### What the browser suite covers (`tests/e2e/site.spec.ts`)

- **All 32 localised routes:** HTTP 200, correct `lang`/`dir`, exactly one `h1`, `noindex,nofollow` robots meta, no canonical/hreflang, no `iframe`/`embed`/`object`, no empty, `#` or `javascript:` links, no broken images, no console errors, no failed responses, **no requests outside the local origin** (all non-local requests are intercepted, aborted and asserted to be zero).
- **Link crawl:** every internal link on every page resolves to 200. The only external link anywhere is `https://iyc.global/`.
- **robots.txt** disallows all crawling. Unknown URLs return a **404 status with the bilingual page**, and its links work.
- **Root:** defaults to `/en/`, honours an `ar-SA` browser setting, remembers the language chosen with the switcher, and shows a working chooser without JavaScript.
- **Showcase:** category filtering and URL state, shared-URL restore, search, the empty state and its reset, combined-filter empty state, Arabic hamza-tolerant search, invalid query values ignored, full list readable without JavaScript.
- **Language switch:** keeps the detail slug and the showcase query (`?q=hotel&category=premium-websites` → Arabic, still filtered).
- **Launch gate:** all 12 items show a non-interactive status panel ("Live demo not yet released" or "Demo in preparation") with **zero links or buttons**, plus the "Preview unavailable" label.
- **Accessibility basics:** skip link moves focus to `<main>`; Tab reaches the nav, language switch and search; breadcrumbs mark `aria-current`; reduced motion zeroes transitions and animation and disables smooth scroll; the contact area has no forms, `mailto:` or `tel:` and links only to iyc.global.
- **Mobile:** **no horizontal overflow at 320, 375 and 412px on all 32 routes**, plus the Arabic empty state with the menu open. The mobile menu opens, closes on Escape (focus returns to the button), and closes after navigating.

### Unit coverage (`tests/unit/`)

- The launch gate is tested with **synthetic fixtures only** (`demo-fixture.example.com`, `preview.fixture.test`, `192.0.2.10`, `2001:db8::1`, all reserved test ranges, not real demo URLs). It rejects http, credentials, non-default ports, IP hosts, localhost, single-label and internal suffixes, `javascript:`, relative, padded and empty URLs, approval without a URL, and hosts not on the allowlist. An empty allowlist blocks everything.
- Catalogue: the 12 authoritative codes in order, D = demo edition and P = in preparation, the release defaults (no URLs, approvals, images or indexing), and no occurrence of the confidential internal names in public content. Validator negative cases (duplicate or bad slug, image path and alt rules, missing file, an in-preparation item approved for launch) and a positive approved-host fixture.

## Measured payload

Method (`scripts/measure-payload.mjs`): for each exported HTML file, sum the gzip (zlib level 9) size of every locally referenced `<script src>` and script preload, excluding `nomodule` polyfills. Shared chunks are counted in full per route. Inline RSC payload is reported separately. Full table: `docs/payload.json`.

| Route | Script files | Initial JS gzip | Inline RSC gzip | HTML gzip |
|---|---|---|---|---|
| `/` (chooser) | 6 | 132.0 KB | 2.2 KB | 2.7 KB |
| `/en/` | 7 | 136.1 KB | 5.7 KB | 8.2 KB |
| `/ar/` | 7 | 136.1 KB | 6.3 KB | 9.0 KB |
| `/en/showcase/` | 8 | 139.4 KB | 6.1 KB | 10.7 KB |
| `/ar/showcase/` | 8 | **139.4 KB** (max) | 6.6 KB | 11.7 KB |
| `/en/showcase/ilvane/` | 7 | 136.1 KB | 4.6 KB | 6.5 KB |
| `/ar/showcase/ilvane/` | 7 | 136.1 KB | 5.1 KB | 7.0 KB |
| `/en/services/`, `/en/about/` | 7 | 136.1 KB | 4.7 / 3.5 KB | 6.3 / 4.7 KB |
| `404.html` | 6 | 132.0 KB | 1.6 KB | 2.1 KB |

Most of this is the React/Next.js runtime, about 132 KB shared by every route.

The fonts are separate from JS: woff2 sizes are Fraunces 36.6 KB (+44.6 KB italic), Instrument Sans 29.4 KB, Noto Naskh Arabic 91.8 KB, and IBM Plex Sans Arabic 41.8 KB / 44.6 KB (400/600). Arabic faces are `unicode-range` scoped. The whole `out/` directory is 4.3 MB, mostly framework chunks and per-route RSC files.

## Screenshots

`docs/screenshots/` was regenerated with `npm run screenshots` (Chromium, reduced motion, local fonts). Each was inspected once.

- Viewport captures at 2× of home, showcase and ILVANE detail in EN/AR at desktop (1440×900) and mobile (390×844).
- Full-page 1× JPEGs of `home-en-desktop`, `home-ar-desktop`, `showcase-ar-mobile` and `detail-ar-mobile`.
- `menu-ar-mobile.png` and `empty-state-en-mobile.png`.

Defects found on inspection and fixed:

- The wordmark read "IYC | IYC Demo Center". It's now "IYC | Demo Center".
- The detail-page placeholder was very tall and cropped its motif. It's now a shallower frame with uncropped art.
- The desktop search field was cramped. It now has a full-width row.

## Not verified / limits

- **Browsers:** Chromium only (Playwright 1.63.0's bundled build). Firefox, Safari/WebKit, real iOS/Android devices and real screen readers were **not** tested.
- **Accessibility:** no automated axe or Lighthouse audit (not installed; no paid tools). Contrast ratios were computed manually for the token pairs (see DESIGN.md). Forced-colours/high-contrast mode was not visually checked.
- **Arabic copy** was written in this session. It should be reviewed by a native Arabic copy editor before release.
- **Feature descriptions** for D01–D09 and the planned scope for P01–P03 summarise the owner's catalogue brief. They were **not** checked against the actual demos, which this session didn't access. The owner should confirm each item's features, journey and caveats.
- **Hosting behaviour:** `scripts/serve-static.mjs` imitates a typical static host (directory index, trailing-slash redirect, 404.html). The real host's 404 and trailing-slash handling must be configured and checked at deployment.
- **No access control exists.** The static pages can't restrict who views them.

## Readiness and blockers (owner decisions)

The site is ready for **owner review** of structure, design, copy and the status model. It isn't ready for public release until:

1. **Final screenshots** for D01–D09 are supplied and approved, and alt text is written (process in `docs/CATALOGUE.md`). Record their licences in `ASSET_LICENSES.md`.
2. **Demo URLs**: the owner authorises the hosts (`APPROVED_LAUNCH_HOSTS`) and approves each item's URL.
3. **Access control** for the preview hub and each demo host is configured on the hosting platform (password, SSO or IP allowlist). It isn't implemented here.
4. **Hostname**: `demos.iyc.global` is confirmed and `NEXT_PUBLIC_SITE_URL` is set, so canonical and hreflang tags are emitted. No DNS changes have been made.
5. **Indexing**: the owner explicitly approves it, then `INDEXING_APPROVED` is flipped. Until then, every page is `noindex, nofollow` and robots.txt disallows everything.
6. **Official IYC logo**: if supplied and verified, it can replace the text wordmark.
7. **Copy review**: native Arabic review, plus the owner's factual check of every catalogue entry.
8. **P01–P03** stay "In preparation" until those demos exist.
