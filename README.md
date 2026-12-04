# IYC Demo Center

A bilingual (English / Arabic, full RTL) static showcase hub for **Innovate Your Code (IYC)** concept and demo editions.

> **Status: private preview for owner review.** It is not indexed, not deployed and not approved for public release. All launch links are disabled. D01–D07 and D09 show owner-instructed screenshots of the concept demos (provenance in `docs/MEDIA_PROVENANCE.json`); D08 (QUIRELL, renamed from ORRERY) and P01–P03 keep placeholders.

- Proposed repository: `iyc-demo-center`
- Proposed future hostname: `demos.iyc.global` (not configured; no DNS or hosting changes have been made)

## Stack

| | |
|---|---|
| Framework | Next.js 16.4.6 (App Router, `output: 'export'`, Turbopack), React 19.3.1 |
| Language | TypeScript 5.9.3 (strict) |
| Styling | Plain CSS on the IYC corporate design tokens (`src/styles/iyc/`); no UI library, no Tailwind |
| Fonts | IYC brand fonts (Sora, Inter, JetBrains Mono; Noto Kufi/Naskh Arabic), self-hosted OFL files via `next/font/local` |
| Tests | `node:test` (unit), Playwright 1.63.0 / Chromium (browser) |
| Runtime | None. Static HTML/CSS/JS only: no server, database, analytics, tracking, embeds or external requests |

Requires **Node ≥ 22.18** (native TypeScript type stripping is used by the validator and unit tests). Developed on Node 22.23.5 / npm 10.9.9.

## Commands

```bash
npm ci
```

```bash
npm run build          # validates the catalogue, then exports static site to out/
```

```bash
npm run preview        # serves out/ at http://127.0.0.1:4173 (local only, no access control)
```

| Script | What it does |
|---|---|
| `npm run dev` | Next.js dev server |
| `npm run validate:catalogue` | Catalogue, image and launch-URL gate (also runs before every build) |
| `npm run lint` | ESLint (`eslint-config-next`, zero warnings allowed) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test:unit` | Launch-gate fixtures, catalogue integrity, search and locale helpers |
| `npm run test:e2e` | Playwright against `out/` (run `build` first) |
| `npm run measure` | Initial-JS gzip size per exported route, 250 KB budget |
| `npm run screenshots` | Regenerates `docs/screenshots/` |
| `npm run screenshots:brand -- --out <dir>` | Before/after capture set used by the brand-alignment report |
| `npm run measure:vitals -- --dir out` | Bytes per resource type and FCP/LCP/CLS (lab) |
| `npm run check` | lint → typecheck → unit → build → measure → e2e |

If your Chromium doesn't match Playwright 1.63.0, set `PW_CHROMIUM_PATH=/path/to/chromium`.

## Pages

| Route | Page |
|---|---|
| `/` | Forwards to `/en/` or `/ar/` (remembered choice, then browser language). Shows a bilingual chooser without JavaScript. |
| `/{en,ar}/` | Home: value proposition, the three kinds of work, featured concepts, status explainer, contact |
| `/{en,ar}/showcase/` | Catalogue with search and filters; state is kept in the URL (`?q=&category=&status=`) |
| `/{en,ar}/showcase/{slug}/` | 12 detail pages: context, features, demonstration path, service, limitations, access |
| `/{en,ar}/services/` | Services overview (anchors `#premium-websites`, `#interactive-experiences`, `#business-systems`) |
| `/{en,ar}/about/` | About, status guide and contact (links only to `https://iyc.global/`) |
| `404.html` | Bilingual not-found page |
| `robots.txt` | `Disallow: /` |

## Where things live

```
src/content/catalogue.ts      ← single source of truth for the 12 items
src/content/dictionary.ts     ← interface copy (EN/AR)
src/config/site.ts            ← release flags: indexing, site URL, approved launch hosts
src/lib/launch.ts             ← launch-URL gate
src/lib/catalogue-validation.ts
scripts/                      ← validator, static preview server, payload measure, screenshots
tests/unit, tests/e2e
src/styles/iyc/               ← IYC tokens (verbatim), base, components, chrome, pages
docs/                         ← DESIGN, CATALOGUE, REPORT, BRAND_ALIGNMENT_REPORT, screenshots, payload.json
```

- To add approved screenshots or demo URLs, see **[docs/CATALOGUE.md](docs/CATALOGUE.md)**.
- For the IYC corporate brand alignment (tokens, fonts, components, differences, measurements, rollback), see **[docs/BRAND_ALIGNMENT_REPORT.md](docs/BRAND_ALIGNMENT_REPORT.md)**.
- For the original design decisions (superseded visually by the brand alignment), see **[docs/DESIGN.md](docs/DESIGN.md)**.
- For verification results and blockers, see **[docs/REPORT.md](docs/REPORT.md)**.

## Release gates (all closed by default)

| Gate | Default | Where |
|---|---|---|
| Search indexing | `INDEXING_APPROVED = false` → `noindex, nofollow` on every page + `robots.txt Disallow: /` | `src/config/site.ts` |
| Canonical / hreflang | Omitted unless `NEXT_PUBLIC_SITE_URL` is a valid `https` origin | build env |
| Launch hosts | `APPROVED_LAUNCH_HOSTS = []` | `src/config/site.ts` |
| Per-item launch | `url: null`, `publicLaunchApproved: false` | `src/content/catalogue.ts` |
| Per-item image | D01–D07 and D09 thumbnails approved for the preview; D08 and P01–P03 `src: null`, `approved: false` | `src/content/catalogue.ts` |

**`noindex` and `robots.txt` are not access control.** They ask well-behaved crawlers not to index the site, but anyone with the URL can still open it. A private preview needs access restrictions on the hosting platform (for example password, SSO or an IP allowlist). Nothing in this static build provides that.
