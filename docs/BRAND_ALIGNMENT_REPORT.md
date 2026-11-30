# Brand alignment report: IYC Demo Center to the IYC corporate design system

Status: **Brand Alignment phase complete; visual review approved by the owner** (one final adjustment applied: header action is secondary). Nothing is pushed, merged, deployed or released. Indexing, launch gates and every catalogue approval flag are unchanged (all closed).

| | |
|---|---|
| Baseline | `2a1941b` ("Build bilingual IYC Demo Center showcase hub (owner-review preview)") on `claude/trusting-hopper-wjdnn4` |
| This work | local branch `worktree-brand-alignment` (git worktree `.claude/worktrees/brand-alignment`), one commit on top of the baseline |
| Design source | `IYC-DESIGN-HANDOFF/` generated 2026-11-30 from the IYC website repository, revision `84f8d4eaaca2bfe09dbeddc24c1efc4daca9a625` (`main`, committed 2026-11-29). The handoff is an untracked folder in the main checkout and is **not** committed here. |
| Preview | `npm ci && npm run build && npm run preview`, then <http://127.0.0.1:4173/en/> and <http://127.0.0.1:4173/ar/> (local only, no access control) |

Upstream finding (corporate website font variables) is recorded separately in `docs/upstream-findings/IYC-WEBSITE-FONT-VARIABLE.md`; the corporate repository was not modified.

## 1. Handoff inspection

Read in full: `README`, `DESIGN_SYSTEM`, `COMPONENT_GUIDE`, `INTEGRATION_GUIDE`, `ASSET_LICENSES`, tokens, `fonts.css`, the CSS recipes, `IsoKit`/`Nav` snippets, and the reference screenshots (home hero, work page, footer, states).

- **Integrity:** all 168 files in `manifest.json` match their SHA-256 and byte size; no missing and no unlisted files.
- **Licensing:** fonts are SIL OFL 1.1 (texts included). Logos and icons are IYC's own assets; the handoff records no authorship/IP statement for the logo (flagged in `ASSET_LICENSES.md`; fine for IYC-owned properties, confirm before any third-party redistribution).
- **Defects in the handoff, handled rather than copied:**
  1. The corporate site's production build never applies its brand fonts (a `next/font` variable loses to `tokens.css` at equal specificity). This build uses different variable names and a test (`brand.spec.ts`) proves Sora/Inter/JetBrains Mono are actually applied and loaded.
  2. The corporate Button/Input drop the focus outline and keep only a gold halo. This build keeps the 2px outline **and** the halo (the handoff's own recipe).
- **Missing information (not invented):** the corporate website has no Arabic, RTL, language switcher or Arabic web font. Arabic typography follows the handoff's documented *print* precedent (Noto Kufi Arabic headings/labels, Noto Naskh Arabic body, no tracking, no uppercase). This is a derived recommendation, not shipped IYC web behaviour, and is the main item for owner review.

## 2. Imported assets

| Asset | Where | Notes |
|---|---|---|
| `tokens.css` | `src/styles/iyc/tokens.css` | Byte-identical to the handoff. |
| Sora, Inter, JetBrains Mono | `src/assets/fonts/*/…-latin-variable.woff2` | Unmodified, Latin subsets only. |
| Noto Kufi Arabic (400, 700), Noto Naskh Arabic (400, 700) | `src/assets/fonts/noto-*-arabic/…-subset.woff2` | Subset to Arabic code points and converted to WOFF2 from the handoff TTFs (`pyftsubset`, shaping features kept), 22–42 KB each. |
| Font licence texts | `public/licenses/fonts/*.txt` | Served with the site. |
| IYC white horizontal logo | `public/brand/iyc-logo-white.webp` | Unmodified. Header 28 px, footer 32 px, chooser/404 40 px. |
| Favicon set | `src/app/favicon.ico`, `icon.svg`, `apple-icon.png` | Unmodified. |

Removed dependencies: `@fontsource-variable/fraunces`, `@fontsource-variable/instrument-sans`, `@fontsource-variable/noto-naskh-arabic`, `@fontsource/ibm-plex-sans-arabic`. No dependency was added. Full provenance and the modification note are in `ASSET_LICENSES.md`.

## 3. Applied foundation

- **Colour/surfaces/borders/shadows/radius/spacing/motion:** only `--iyc-*` tokens (no raw hex in components). Ground `#0A0F0D`, alternating `bg-subtle` bands separated by hairlines, `surface` cards (20 px radius, `border-strong`), `surface-inset` wells, flat gold `#C9A23A` (the retired `#D4AF37` is gone; a test fails the build if it reappears), no gold gradients.
- **Typography:** Sora 800 display (`clamp(40px,5.6vw,64px)`), Sora 700 H1/H2, 600 H3/H4; Inter body/UI; JetBrains Mono UPPERCASE `+0.18em` eyebrows with the gold hairline tick. Computed values asserted in tests (h1 weight 800, eyebrow tracking 2.16 px, primary button `rgb(201,162,58)` pill).
- **Layout:** 1280 px container, `4vw` page inset, 960 px interior-hero column, section rhythm `clamp(56px,8vw,96px)`, breakpoints 640/768/1024 (nav switches at 1024).
- **Buttons/links:** pill buttons (primary flat gold with glow and 2 px lift, secondary hairline to gold), mono gold CTA links with sliding arrow (mirrored in RTL).
- **Icons:** inline SVG, 24 px grid, 1.5 px `currentColor` strokes, no icon library.
- **Motion:** brand ease `cubic-bezier(0.22,1,0.36,1)`, durations from tokens; hero line draws once and blocks rise 6 px, **only** under `prefers-reduced-motion: no-preference`; reduced motion collapses all durations (token level and global rule).

## 4. Components and pages

| Area | Change |
|---|---|
| Header | Sticky, transparent at the top, hairline glass after 8 px scroll (glass on a pseudo-element so the fixed mobile sheet is not trapped). Official lockup + "Demo Center" label, four existing links, active page gets the single gold underline, language switch (pill, 44 px, label in the target language/script), "Contact IYC" secondary (hairline pill) action to the official site only. |
| Mobile nav | 44 px menu button morphing to ×, full-height sheet under the header, scroll lock, Escape closes and returns focus, Tab cycles inside the header, closes on navigation and when resized to desktop. Language switch and contact action pinned at the bottom of the sheet. |
| Footer | Inset surface, logo, locked positioning line, statement and disclaimer, three link columns (Explore, Showcase categories, Official website), mono meta row. |
| Home | Hero (mono eyebrow, display H1 with one gold trailing word, lead, two CTAs, honesty note, original isometric illustration), service categories (three cards with isometric glyphs), featured projects (cards), business-systems section (services copy, chips, the three business-system projects), status explainer, closing CTA block with isometric grid. |
| Showcase | Interior hero, inset filter well, pill filters (selected state: gold hairline), mono result count, chaptered 3/2/1-column card grid, dashed empty state. |
| Project detail | Interior hero with breadcrumb/code/category, facts row, inset media well (placeholders unchanged, recoloured to the IYC green palette), context, features, demonstration journey, limitations (warning-toned panel), sticky aside with access panel (lock icon, no link) and related IYC service, previous/next pager. |
| Supporting | Services (index pills, numbered sections, related-project chips, approach columns, CTA block), About and contact (single official-site link in `#contact`), language chooser, bilingual 404 (mega numeral, two columns, divider on the correct side in RTL). |

Project-specific identity stays in project names (`<bdi>` Latin brand names), summaries and the media wells; the surrounding application is uniformly IYC.

## 5. Design differences from the corporate site, and why

| Difference | Reason |
|---|---|
| Header is `sticky`, not `fixed`, below a preview ribbon | The ribbon is a release-governance notice that should scroll away; a fixed header would force a permanent 32 px offset. |
| Language switch and contact action live inside the nav panel (bottom of the sheet on mobile) | Keeps focus order equal to visual order and the 320 px header uncluttered. |
| Mobile menu is a disclosure (existing, tested pattern), not `role="dialog"` | Preserves existing accessibility semantics; added scroll lock and Tab cycling to match the corporate behaviour. |
| Hero is an original isometric illustration, not the 3D poster | The 3D scene code is not exported and the poster is the corporate hero; the illustration uses the same kit, lighting and line-draw motion and depicts the three kinds of work. |
| One gold word in the hero H1 | Allowed by the system ("one gold phrase per heading"); delete `titleAccent` to remove. |
| Header "Contact IYC" is the secondary button variant (the corporate header uses primary gold) | Owner decision after visual review: keeps the hero CTA as the viewport's gold field. The hero's gold heading accent is kept, also by owner decision. |
| Project placeholder art uses emerald/forest instead of gold | Twelve gold strokes on the showcase would break the single-accent rule. Placeholders are otherwise unchanged. |
| Selected filter pills use a gold hairline | Selection is a sanctioned gold use; two small hairlines per view. |
| Arabic: Kufi/Naskh, no uppercase/tracking, body +1 px (17 px, line-height 1.75) | Handoff print precedent plus legibility: Naskh has a small x-height, so web body is a step *larger*, not smaller as in print. |
| Arabic faces listed before the Latin faces in the font stacks, with no bundled fallback | `next/font` writes each font's fallback (ending in a generic family) into its variable; a combined stack let it swallow Latin text, and the local-Arial fallback would claim Arabic on devices that have Arial. Arabic faces have a `unicode-range`, so English pages do not download them. |
| Latin-only font subsets | All Latin content is covered; latin-ext/greek/cyrillic were not needed. |
| Footer positioning line stays Latin in Arabic | It is IYC's locked English string. |
| Focus: 2 px outline plus halo | The handoff's recipe; the corporate site's halo-only is documented there as a deviation. |

## 6. Verification (final run on a clean `npm ci`)

| Check | Result |
|---|---|
| `npm ci` (frozen lockfile) | 355 packages, clean |
| `npm run validate:catalogue` | OK: 12 items, 0 approved images, 0 launchable demos, 0 approved launch hosts |
| `npm run lint` (zero warnings) | pass |
| `npm run typecheck` | pass |
| `npm run test:unit` | 34 / 34 pass |
| `npm run build` | 39 static pages generated |
| `npm run measure` (budget 250 KB gzip) | largest initial JS **139.9 KB** (`/ar/showcase/`), baseline 139.4 KB; all 36 routes under budget (`docs/payload-brand-alignment.json`) |
| `npm run test:e2e` | **79 / 79 pass**: the 68 original tests unmodified and unweakened, plus 11 new in `tests/e2e/brand.spec.ts` |

New tests cover: brand fonts applied **and loaded** (EN and AR), computed token values, Arabic tracking/uppercase off, no `#D4AF37` and no gold-gradient use in shipped CSS, logo/favicon/licence files served, header glass on scroll, gold active-link underline, mobile sheet scroll lock and Tab containment, no horizontal overflow at 768/1024/1440 on all 32 routes (existing tests cover 320/375/412). Every page still makes zero external requests (existing assertion).

Issues found and fixed during verification: lazily loaded footer logo tripped the "images decoded" assertion (made eager); grid tracks and the status badge caused 14-108 px overflow at 320-412 px (`minmax(0,1fr)`, badge wraps); chapter numeral columns were misaligned between sections; the 404 column divider was on the wrong side in RTL; the font-stack interaction above.

## 7. Performance (lab: headless Chromium, localhost, cold cache, no throttling)

Median-scale numbers only; sub-second timings on localhost are noise-dominated, so compare bytes. Raw data: `docs/brand-alignment-vitals-{before,after}.json`.

| Page (desktop) | Fonts before / after | CSS gzip | Images | Total transfer before / after | CLS before / after |
|---|---|---|---|---|---|
| `/en/` | 151.6 / **124.2 KB** | 7.0 / 8.7 KB | 0 / 12.8 KB (logo) | 378 / 392 KB | 0 / 0 |
| `/ar/` | 288.0 / **187.0 KB** | 7.0 / 8.7 KB | 0 / 12.8 KB | 525 / **465 KB** | 0.028 / 0.038 |
| `/en/showcase/` | 151.6 / **124.2 KB** | 7.0 / 8.7 KB | 0 / 12.8 KB | 397 / 390 KB | 0.001 / 0 |
| `/en/showcase/ilvane/` | 107.0 / 124.2 KB | 7.0 / 8.7 KB | 0 / 12.8 KB | 332 / 386 KB | 0.003 / 0 |

Initial JS is unchanged (139.4 to 139.9 KB gzip). FCP/LCP stayed between 56 and 152 ms on every page in both builds. Arabic pages got lighter; the English detail page got heavier because it now loads three brand faces plus one Arabic face for the "العربية" switch label. Arabic CLS rose slightly (0.028 to 0.038, both "good" under 0.1) because the Arabic faces no longer carry a metric-adjusted fallback. No third-party request is made on any page.

## 8. Screenshots

`docs/screenshots/brand-alignment/before/` (baseline `2a1941b`) and `after/`, each: home, showcase, project detail, services, about in EN and AR, desktop (1440×900) and mobile (390×844); full-page JPEGs of home, showcase and detail; mobile menu (EN, AR); empty state; bilingual 404; language chooser. Regenerate with `npm run build && npm run screenshots:brand -- --out <dir>`. The original `docs/screenshots/*` and `docs/REPORT.md` are untouched.

## 9. Visual review

One review pass over every captured page. Defects fixed: chapter numeral misalignment, 404 divider in RTL, Arabic body size, lazy logo, mobile overflow (see section 6). Observed and left as designed: the breadcrumb's last item repeats the eyebrow on Showcase/Services/About (pre-existing content structure).

## 10. Remaining limitations and open decisions for the owner

1. **Arabic is derived, not sourced.** Kufi/Naskh, the +1 px body step and the mirrored layout need your approval; no IYC Arabic web design exists to compare against.
2. **Gold budget (resolved).** Owner approved the visual review with one adjustment: the header "Contact IYC" action became the secondary variant. The primary gold hero CTA and the gold heading accent stay. Remaining gold in the first viewport: hero CTA, one heading word, the active-nav underline, eyebrow tick.
3. **Corporate site comparison used the handoff's screenshots only;** the live iyc.global was not inspected (the handoff states the same).
4. **Logo SVG/favicon are traced from raster masters** (handoff caveat); the 28 px header lockup is the approved raster. No logo authorship record exists.
5. **Scroll-reveal animation is not implemented** (the corporate `RevealObserver`); motion is limited to hover/press, the hero line draw and block rise. Adding it needs a small client observer.
6. **Tests run on Chromium only** (pre-existing); no Firefox/WebKit, and no automated axe/contrast scan. Contrast relies on the handoff's computed token ratios; keyboard, focus and reduced-motion are covered by tests.
7. **Project media are still placeholders** by design; no screenshots, live URLs or approvals were added.
8. `npm run screenshots` (the old script) still writes to `docs/screenshots/` and would overwrite the preserved baseline captures; use `screenshots:brand` for new sets.
9. The handoff's `app-icons/` set is 2-bit colormap and was not used; no web manifest, OG image or installable icons were added (noindex preview).

## 11. Rollback

The change is one commit on `worktree-brand-alignment`; `claude/trusting-hopper-wjdnn4` is untouched at `2a1941b`.

- Discard everything: leave the branch unmerged, or `git worktree remove .claude/worktrees/brand-alignment && git branch -D worktree-brand-alignment`.
- Revert after merging: `git revert <commit>`. This restores the old CSS, fonts and `package.json`/lockfile (run `npm ci` after).
- Partial rollback is not recommended: the CSS, components, fonts and `brand.spec.ts` assertions are coupled. Revert the commit as a whole.
