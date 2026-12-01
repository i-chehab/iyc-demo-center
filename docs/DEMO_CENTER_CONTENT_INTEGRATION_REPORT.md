# Demo Center: catalogue and media integration

**Date:** 2026-12-01 · **Base:** `c0027d833ac8d7c882d92710fd20bb761d697af3` (brand alignment, approved) · **Branch:** `worktree-content-integration` (worktree `.claude/worktrees/content-integration`) · Local only: no push, merge, deploy or publication.

The locked `brand-alignment` worktree (`worktree-brand-alignment` @ `c0027d8`) and `claude/trusting-hopper-wjdnn4` @ `2a1941b` were not touched.

## 1. Outcome

- D01–D09 cards and detail pages show a verified thumbnail: a screenshot of each concept demo site, with a visible caption that says what it is.
- P01–P03 keep the original placeholder.
- The catalogue copy for the nine concepts was tightened to match the verified demos. P01–P03 copy now states their real status.
- Layout, tokens, typography, filters/search, URL state, routes, RTL, noindex/robots and every launch gate are unchanged.

| Check | Result |
|---|---|
| Catalogue | 12 items (D01–D09, P01–P03), same codes, slugs and order |
| Routes | 39 static pages generated, 36 HTML routes measured (2 locales × 16 pages, `/`, `404`), as at baseline |
| `npm ci` (frozen, offline cache, Node 24.21.0) | 355 packages, clean |
| `validate:catalogue` | OK: 12 items, 9 approved images, 0 launchable demos, 0 approved hosts |
| `lint` (0 warnings) / `typecheck` | pass / pass |
| `test:unit` | **42 / 42** (34 baseline + 8 new) |
| `build` | pass, 39 pages |
| `measure` (250 KB budget) | largest initial JS 140.1 KB gzip (`/ar/showcase/`), baseline 139.9 KB |
| `test:e2e` (Chromium) | **88 / 88** (79 baseline + 9 new) |

Node note: the system Node 22.22.1 cannot run `scripts/validate-catalogue.ts` (no TypeScript stripping in that build), so every step ran on nvm Node 24.21.0 (`engines: >=22.18`). Builds ran strictly one at a time.

## 2. Media handoff verification

Source: `iyc-release-preparation-20261201-003620/demo-center-media-handoff/` (manifest SHA-256 recorded in `docs/MEDIA_PROVENANCE.json`).

- **Files:** 54 listed, 54 on disk, 0 unlisted. SHA-256, byte size and pixel dimensions match the manifest for all 54.
- **Source:** 17 of 17 committed sources were re-read at the exact `commit:path` from each demo repository's object store (read-only, no git command run in those repositories), and they match the originals byte for byte. The D06 detail is a fresh capture with no committed source. It was not imported.
- **Imported:** the nine thumbnails only, as the handoff's 1440w and 720w WebP files, byte-identical. That is 18 files, 1.2 MB, in `public/media/showcase/<slug>/thumbnail-{1440w,720w}.webp`.
  - All are 16:10 and at most 143 KB, within the documented budget of about 250 KB, so nothing was re-encoded. Each derived hash equals the handoff hash.
  - The originals stay in the handoff; their hashes are recorded.
- **Not imported:** the nine detail images, because they are outside this scope. The detail pages show the thumbnail.

## 3. What changed

**Schema** (`src/content/types.ts`). `PreviewMedia` gains four optional fields:
- `variants`: srcset encodes.
- `disclosure`: one of `concept-screenshot`, `ai-editorial`, `simulated-telemetry`, `local-retrieval`, `original-art`.
- `provisional`.
- `approvalReference`.

The validator requires `disclosure` with `src`, and `approvalReference` with `approved: true`. It also checks that variants sit in the slug folder, exist, and are narrower than `src`.

**Rendering** (`PreviewMedia.tsx`). The image uses `srcset` + `sizes`: 720w on desktop cards, 1440w on detail pages and high-DPR phones. It keeps intrinsic `width`/`height` (CLS ≤ 0.004). Cards load lazily and the detail page loads eagerly.
- **Caption:** placed in the existing `.media__caption` slot, with no new visual style.
  - Cards and phones show a short mono title, e.g. "Concept demo · AI imagery".
  - Detail pages from 640 px also show a one-sentence note.
- **Markup:** `data-provisional` is set on D04 and D06.
- **Frame:** real screenshots use the 16:10 detail frame that `docs/CATALOGUE.md` already documented (2 CSS rules).
- **Showcase payload:** the internal approval note is stripped from the client payload.

**Disclosures**

| Item | Caption | Why |
|---|---|---|
| D01, D03, D04, D05, D06 | Concept demo · AI imagery | The screenshot contains a labelled AI editorial image; the note says it "is not an exact product model". |
| D02 | Concept demo · screenshot | CGI render of the ARC-01 study model. |
| D07 | Concept demo · simulated telemetry | Fictional plant, synthetic telemetry. |
| D08 | Concept demo · local retrieval simulation | In-browser BM25 over fictional documents, no live model. |
| D09 | Concept demo · original digital art | Procedural, code-generated works with no third-party art. |

**Copy** (`catalogue.ts`, EN + AR, kept concise). Facts were checked against each demo's README, docs and copy at its approved commit.
- **D01:** the finder is rule-based, the "vessel studio" is 3D, and the hero is AI and not the exact vessel.
- **D02:** names ARC-01 and the 3D configurator; the AI campaign shows a different car.
- **D03:** Villa Rawda 3D explorer.
- **D04:** Arc 39 and a 3D configurator; the AI hero differs from the model.
- **D05:** 3D room planner and the AI room caveat.
- **D06:** AI imagery caveat.
- **D07:** fictional plant and vendor, simulated alarms.
- **D08:** local retrieval simulation, ticket previews not created, and the concept/fictional library caveat (a new unit test caught that it was missing).
- **D09:** original procedural string sculptures across three rooms, with a fictional host.
- **P01:** "deployment profile validated locally; it is not public".
- **P02, P03:** "discovery is pending, so scope and features are not yet defined".

No URLs, client names, private product names or customer data appear. The existing confidential-name test still passes.

**Alt text:** verbatim from the manifest, except D01, where "an AI-generated editorial image" was added.

**Tests**
- Unit `release defaults` now names D01–D09 in `APPROVED_MEDIA` and keeps every launch and indexing assertion, as `docs/CATALOGUE.md` §4 requires.
- New `tests/unit/media.test.ts` checks:
  - public files ↔ `MEDIA_PROVENANCE.json` (hash, bytes, 16:10);
  - no unrecorded file;
  - the catalogue ↔ provenance;
  - only D04 and D06 provisional;
  - each concept states what is simulated, fictional or AI;
  - P01–P03 status wording;
  - no URLs or client claims.
- E2E route test now brings lazy thumbnails into view before its "every image decoded" assertion, which makes it stricter.
- The launch-gate test checks image vs placeholder per item.
- New `tests/e2e/media.spec.ts` covers:
  - EN/AR loading with no external requests;
  - alt text, dimensions and captions;
  - the provisional markers;
  - srcset choice (720w on desktop, 1440w on a 3× phone);
  - the 16:10 detail frame and the RTL caption position;
  - the phone caption;
  - P-item placeholders;
  - filter/search sync;
  - CLS.

**Tooling.** `scripts/brand-screenshots.mjs` now loads lazy images before each capture and adds six detail pages. Full-page shots grow the viewport instead of using `fullPage`, because the first run captured blank frames for async-decoded images. Live rendering was confirmed correct.

## 4. Size and performance (against the brand-alignment baseline, same machine)

Initial JS: unchanged chunks. The largest route is 139.9 → **140.1 KB** gzip, and the maximum per-route JS delta is +218 B (`/en/showcase/`, the new caption strings). Inline RSC data grows by at most +2.2 KB and HTML by at most +2.8 KB gzip (`/ar/showcase/`, from the alt text and captions). Raw per-route data is in `docs/payload-content-integration.json`.

Transfer on a cold load (headless Chromium, localhost; text gzipped). Raw data is in `docs/content-integration-vitals-{before,after}.json`:

| Page | Images before → after | Total before → after |
|---|---|---|
| desktop `/en/` | 12.8 → 103.2 KB | 391.5 → 487.5 KB |
| desktop `/en/showcase/` | 12.8 → 302.7 KB | 390.1 → 688.3 KB |
| desktop `/en/showcase/ilvane/` | 12.8 → 92.8 KB | 386.3 → 472.2 KB |
| mobile (2×) `/en/` | 12.8 → 172.0 KB | 356.3 → 521.1 KB |
| mobile (2×) `/en/showcase/` | 12.8 → 487.9 KB | 313.7 → 789.6 KB |
| mobile (2×) `/en/showcase/ilvane/` | 12.8 → 92.8 KB | 331.0 → 416.9 KB |

CLS stays ≤ 0.004 on every page except desktop `/ar/`. That page measured 0.038, the same value the brand report recorded for its Arabic font swap; the baseline run measured 0 on this machine, so it is noise in the font-swap timing, not images. FCP/LCP are noise-dominated on localhost (60–500 ms across runs), so compare bytes.

Trade-off: a 2× phone picks the 1440w file because 720w falls below 780 device px. That makes the mobile showcase the heaviest page (about 490 KB of lazy images). An intermediate width (about 960w) would roughly halve this, but it needs a new derivative from the handoff, which is an owner call.

## 5. Evidence

`docs/screenshots/content-integration/` holds 61 files, regenerated with `npm run build && npm run screenshots:brand -- --out docs/screenshots/content-integration`:
- Home, showcase, ILVANE detail, services and about, in EN/AR at desktop (1440×900) and mobile (390×844), including full-page home, showcase and detail.
- Detail pages for NERIVANE, AELVORA, TESSALINE, ORRERY, HALATION and Store & POS, at the same locales and sizes.
- The mobile menu, the empty state, the 404 page and the language chooser.

## 6. Assets that need the owner

| Asset | Needs |
|---|---|
| All nine thumbnails | **Public-release approval.** Display in the preview was owner-instructed (recorded as `approvalReference`). The handoff status was `ready_for_owner_review`, catalogue publication `NOT_APPROVED`. |
| D01, D03, D04, D05, D06 | AI image generator terms and provenance review (owner-reported, unreviewed). |
| **D04, D06** | **Provisional: refresh required.** Final corrections are fixing the D04 901–1000 px hero overlap and D06's 375 px CLS and `/explore/` header contrast. As of 19:01 that workstream has QA logs and screenshots but **no media handoff**. Nothing was taken from its worktrees. Refresh steps are in `docs/MEDIA_PROVENANCE.json` → `refresh_instructions`. |
| All alt text and captions | Native Arabic review. |
| All names; D07 framing | Trademark clearance; review of the fictional-vendor framing. |

**Assumption to confirm.** I read "integrate verified thumbnails" as owner approval to show them in this preview, so `approved: true` is set for D01–D09 only. If that is wrong, set `approved: false` (one line in the `thumbnail()` helper in `catalogue.ts`) and the placeholders return. The tests name the items, so they would need the same edit.

## 7. Rollback

Leave the branch unmerged, or run `git worktree remove .claude/worktrees/content-integration && git branch -D worktree-content-integration`. After a merge, `git revert <commit>` restores the placeholders. No dependency changed.
