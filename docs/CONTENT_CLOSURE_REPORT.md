# Demo Center: controlled content closure

**Date:** 2026-12-01
**Branch:** `worktree-content-integration`, on top of `33e353aca498c5ac9dd22dded9e22f702a5b2ce4` (base `c0027d8`).
**Status:** accepted by the owner and committed as one local commit on this branch (§12). There was no merge, push, deploy or publication.

Peer work was not touched:
- `claude/trusting-hopper-wjdnn4` @ `2a1941b` and `worktree-brand-alignment` @ `c0027d8`;
- the demo repositories, which were accessed only through read-only object-store reads;
- both handoff folders;
- every other worktree and lock.

The work ran in three rounds:
- **Round 1 (HOLD, §1–§7)** found no verified input that allowed code or media changes.
- **Round 2 (§8)** carried out the owner decisions of 2026-12-01:
  1. D04 and D06 are final for internal preview;
  2. thumbnail variants are derived from the verified originals;
  3. prefetch is off on project cards;
  4. payloads are re-measured;
  5. the full regression suite is re-run.
- **Round 3 (§8.6)**, after owner acceptance: prefetch is off on the detail-page prev/next links, followed by the final regression and the commit.

**Public release remains unauthorized.**

## 1. Round 1 outcome (superseded where §8 says so)

| Item | Round 1 state | Now |
|---|---|---|
| D01–D09 thumbnails and EN/AR copy | Kept; the 18 files are byte-identical to the handoff | Unchanged, plus 27 derived variants (§8.2) |
| P01–P03 placeholders, gates, robots/noindex, URL/filter behaviour | Unchanged | Unchanged and re-verified (§8.5) |
| D04/D06 provisional | Held: no checksummed addendum and no owner confirmation | **Final for internal preview** (§8.1) |
| 960w derivative | Blocked: none existed | **Done**, together with 480w and 1200w (§8.2) |
| Card-link prefetch preloading detail heroes | Found and reported | **Fixed on project cards** (§8.3) |
| Caption/alt truthfulness | Checked, no change | Unchanged |
| Native Arabic review | Pending, no evidence | Pending |
| Rights and trademark | Recorded separately | Unchanged, all open |

## 2. Media handoff inspection (round 1, read-only)

- **Original handoff:** `iyc-release-preparation-20261201-003620/demo-center-media-handoff/`.
  - Manifest SHA-256 `0fa296f8…11df7fe`, unchanged.
  - It holds 18 originals and 36 WebP files, with no 960w.
- **Final-corrections handoff:** `iyc-final-corrections-20261201-183731/demo-center-media-handoff/` holds only `README.md` (SHA-256 `daf1783e…cd18e47`).
  - It states: "No Demo Center media file is superseded."
  - It has no manifest or checksums.
  - The `FINAL_CORRECTIONS_REPORT.md` it relies on does not exist under `iyc-demos/`.
- **Not imported:** uncommitted QA captures in `screenshots/D04|D06/{replacements,recaptured-unchanged}/` and `visual/**`. They show other views and are not in any manifest.
- **D04 and D06, read-only object diff:**
  - **D04** `e9395d7..0014352` changes only `globals.css`, inside `@media (min-width: 901px) and (max-width: 1099px)`.
  - **D06** `5b25844..2096e32` changes a `:lang(en)` CTA rule inside `@media (max-width: 400px)`, changes the `/explore`-only header, and adds licence texts.
  - The thumbnail source blobs are unchanged: D04 `af3a0ac4…`, D06 `2732ca1b…`.

## 3. Captions, alt text, limitations

- **Alt text** was compared programmatically with the manifest.
  - D02–D09 are verbatim in EN and AR.
  - D01 differs only by the documented AI-disclosure insertion, in both locales.
- **Captions** follow the manifest's `depicts_ai_generated_imagery` flag: AI imagery for D01 and D03–D06; screenshot, simulation and original-art captions for the rest. No caption claims public deployment or an exact product model.
- **Limitations:** all 12 detail pages render the same number of limitations in EN and AR (2–4 each). Phones keep the short caption, and the full statement is in the limitations section (`media.spec.ts`).
- **Wording nit (unchanged):** the `ai-editorial` note says "not an exact product model", which is loose for D03 (a house) and D06 (a resort). Fold it into the copy review.
- **Native Arabic review:** pending. No record of it exists.

## 4. Round 1 measurements (`33e353a`)

Full data is in `docs/content-closure-media.json` → `round1_hold`. On a fully scrolled showcase:
- mobile loaded 802.4 KB of thumbnails (9 × 1440w);
- desktop @1× loaded 292.3 KB of cards plus up to 802.4 KB of detail-hero preloads, which came through link prefetch.

## 5. Round 1 regression

On `33e353a`, unchanged:
- validate OK; lint and typecheck pass; 42/42 unit; build passes; largest initial JS 140.1 KB gzip.
- E2E: 84/88 with parallel workers under load average about 30 (all four failures were timing-related), then 88/88 serially.

## 6. Prefetch root cause

1. The detail image is eager.
2. React therefore puts a preload hint in the detail route's RSC segment: `:HL[".../thumbnail-1440w.webp","image",{imageSrcSet…,imageSizes:"(min-width: 1344px) 1280px, 100vw"}]` in `out/<locale>/showcase/<slug>/__next.$d$locale.showcase.$d$slug.__PAGE__.txt`.
3. Next `<Link>` viewport prefetch fetched that segment for every visible card, and the browser then preloaded the hero.

Proof at 1440@1×: blocking RSC prefetch removed all 1440w requests from the showcase. It went from 13 media requests, 4 of them 1440w, to 9 requests and 0 1440w.

## 7. Screenshot tooling note

`scripts/brand-screenshots.mjs` full-page captures sometimes show lazy thumbnails blank under load:
- the committed EN showcase evidence has D06–D09 blank;
- the round-1 AR rerun had D01 and D04–D09 blank.

This is an evidence-tooling defect. E2E and the measurements confirm that every image decodes. It was left unchanged, as tooling is out of scope.

## 8. Round 2: owner decisions applied

### 8.1 D04 and D06 final for internal preview

**Source verification.** The demo repositories were read through `git --no-optional-locks cat-file blob <commit>:<path> | sha256sum`.

| | Approved commit | Fix head (tree) | Source blob | SHA-256 at both commits = handoff original |
|---|---|---|---|---|
| D04 | `e9395d7` | `0014352` (`42573ca9…`) | `af3a0ac4…` | `4eedb652009a875c44726cc3274dd2e7baede9968a33b57448b0d6c9216020e1` |
| D06 | `5b25844` | `2096e32` (`de0d6935…`) | `2732ca1b…` | `90f3d8bc341852ac04df2492d4af53cb4298b79906e8c353d92a2f0cd277623b` |

The fix-head trees equal the tested trees in `LOCAL_INTEGRATION_PLAN.md`.

**Addendum.** `docs/MEDIA_ADDENDUM_20261201.json`, SHA-256 `13f125a488b36485d50ab74b581cb360adb08662e8c5f1400da26e3dcf1c1ba7`. The sidecar `docs/MEDIA_ADDENDUM_20261201.json.sha256` passes `sha256sum -c`. The addendum records:
- the owner decisions;
- `public_release: NOT AUTHORIZED`;
- the verification above;
- the unchanged Demo Center file hashes;
- the derivation recipe and parity check;
- the size evaluation;
- all 27 new files.

**Code.** The two `true` (provisional) arguments were removed from `catalogue.ts`, so `data-provisional` no longer renders.

**Provenance.** In `MEDIA_PROVENANCE.json`, D04 and D06 now have `provisional: false` and `approval.final_for_internal_preview` with the addendum hash. `refresh_instructions.status` is marked resolved.

### 8.2 Responsive thumbnail variants

**Recipe.** Pillow 12.1.1 / libwebp 1.5.0, which was already on the system; no project dependency was added.
1. Verify the original's SHA-256 against `MEDIA_MANIFEST.json`.
2. Convert to RGB.
3. For D07 only, crop to the top 1440×900.
4. Resize with LANCZOS to (w, w×10/16).
5. Save as WebP with `quality=82, method=6`.

**Parity.** The same recipe reproduces **all 18 existing handoff derivatives byte-for-byte**, and a second run produced identical bytes.

**Size rule.** A width is added only if Chromium selects it on a representative profile **and** it cuts that profile's fully scrolled showcase thumbnail bytes by ≥20%.

The KB figures are the totals for the nine thumbnails at that width.

| Width | KB (9 thumbnails) | Selected on | Saving | Decision |
|---|---|---|---|---|
| 480w | 149.3 | Desktop @1× cards (1440, 1920); DPR-1 phones | −49% against 720w | **added** |
| 960w | 448.9 | DPR 2: 1440@2, 768@2, 375/390@2 | −44% against 1440w | **added** (authorized) |
| 1080w | 534.2 | 360@3 only, if 1200w is present | −14% | rejected |
| 1200w | 619.8 | 360@3, 390@3, 412@2.625 | −22.5% against 1440w | **added** |

**Quality.** PSNR was measured at the displayed size against a LANCZOS reference.
- New widths are within 0.8–3.2 dB of the width they replace, and all are ≥31.9 dB.
- Visual spot checks: D03 480w at 400 px, D08 1200w at 1170 px. No visible difference.

**Files.**
- 27 new files: `public/media/showcase/<slug>/thumbnail-{480w,960w,1200w}.webp`, 1218.0 KB in total, all 16:10.
- The existing 18 files are untouched, and `public/media` is now 2.4 MB.
- `thumbnail()` emits `srcset` 480/720/960/1200/1440.
- Each new file is recorded in `MEDIA_PROVENANCE.json` with `original_sha256`, and the unit tests check bytes, hash, 16:10 and that it traces to its item's original.

### 8.3 Prefetch disabled on project cards only

`src/components/ProjectCard.tsx`: the card's single link gets `prefetch={false}`, with a one-line comment explaining why.
- `ProjectCard` is the one card component, used by the showcase explorer and the home "featured" row.
- Every other link keeps the default: pager prev/next, header, footer, breadcrumbs and services.
- Navigation is unchanged: client-side routing still happens on click.
- The detail-page hero is unchanged: still eager and still preloaded in its own page's HTML.
- E2E checks this: on the scrolled showcase there are 0 detail-route RSC fetches and only 9 × 480w media requests; clicking the D04 card reaches `/en/showcase/nerivane/` with an eager hero that decodes.

### 8.4 Re-measured image payloads

- **Setup:** 14 profiles × 5 pages. The "before" is a clean `33e353a` build made from `git archive` outside the repo (since deleted); the "after" is the final worktree build.
- **Data:** `docs/content-closure-media.json` → `round2.before` / `round2.after`.
- **Cache:** headless Chromium on localhost. The static server sends no `Cache-Control`/`ETag`, so revisits re-downloaded everything (0 cache hits in every pass). Real warm-cache savings depend on host headers, which are not yet defined.
- **Decoding:** every image decoded in every row.

**Showcase `/en/showcase/`, image KB:**

| Profile | Cold viewport before → after | Fully scrolled before → after | Selected |
|---|---|---|---|
| desktop 1920 @1 | 292.3 → 151.6 | 546.6 → **151.6** (−72%) | 480w |
| desktop 1440 @1 | 292.3 → 151.6 | 1094.7 → **151.6** (−86%) | 480w |
| laptop 1536 @1.25 | 292.3 → 292.3 | 732.8 → **292.3** (−60%) | 720w |
| laptop 1280 @1.5 | 292.3 → 292.3 | 1094.7 → **292.3** (−73%) | 720w |
| desktop 1440 @2 | 802.4 → 451.3 | 802.4 → **451.3** (−44%) | 960w |
| tablet 768 @2 | 802.4 → 451.3 | 802.4 → **451.3** (−44%) | 960w |
| phone 390 @1 | 173.1 → 90.6 | 292.3 → **151.6** (−48%) | 480w |
| phone 360 @1.5 | 173.1 → 173.1 | 292.3 → 292.3 (0%) | 720w |
| phone 375 @2 | 476.5 → 269.1 | 802.4 → **451.3** (−44%) | 960w |
| phone 390 @2 | 476.5 → 269.1 | 802.4 → **451.3** (−44%) | 960w |
| phone 412 @2.625 | 580.6 → 452.0 | 802.4 → **622.1** (−22%) | 1200w |
| phone 360 @3 | 476.5 → 371.1 | 802.4 → **622.1** (−22%) | 1200w |
| phone 390 @3 | 476.5 → 371.1 | 802.4 → **622.1** (−22%) | 1200w |
| phone 430 @3 | 580.6 → 580.6 | 802.4 → 802.4 (0%) | 1440w (needs 1290 px) |

**Arabic showcase.** `/ar/showcase/` gives the same results. The only difference is at 390@2/@3 cold viewport, where 6 thumbnails are in view.

**Home `/en/`, fully scrolled:**

| Profile | Before → after |
|---|---|
| 1440@1 | 334.1 → 47.0 KB |
| DPR 2 | 242.9 → 136.5 KB |
| DPR 3 | 242.9 → 187.8 KB |

**Detail pages, cold viewport (hero only):**

| Profile | Before → after |
|---|---|
| Desktop (1440w) | 80.4 KB, unchanged |
| Phones @1 | 31.5 → 16.4 KB |
| Phones @2 | 80.4 → 46.3 KB |
| Phones @2.625–3 | 80.4 → 63.4 KB |

In round 2, fully scrolled detail pages still fetched 1–3 images in **both** builds, depending on timing. That came from the pager's prev/next prefetch, which was removed in round 3 (§8.6).

**Text payload.** Initial JS per route is identical (largest 140.1 KB gzip). The longer `srcset` adds at most +0.2 KB gzip of inline RSC and +0.4 KB gzip of HTML per route.

### 8.5 Regression on the final code

Run with Node 24.21.0. `npm ci` was not needed: the lockfile is unchanged and `npm ls` exits 0.

| Check | Result |
|---|---|
| `validate:catalogue` | 12 items, 9 approved images, 0 launchable demos, 0 approved hosts |
| `lint` / `typecheck` | pass / pass |
| `test:unit` | **43/43**: the provisional test was replaced by "no thumbnail provisional and D04/D06 carry the addendum hash", and a new test checks that every derived variant traces to its original and every item has 5 widths |
| `build` | pass, 36 HTML routes |
| `measure` | largest initial JS 140.1 KB gzip (budget 250 KB), identical per route to round 1 |
| `test:e2e` (default workers, load average about 12–16) | **89/89**: the provisional test was rewritten, the srcset test covers DPR 1, 2 and 3 plus the desktop detail image, and a new test covers card prefetch and navigation |
| New and changed E2E tests, `--repeat-each=5` | 15/15 |
| Screenshots (61) against round 1 | Same set of 61. Differences are in the thumbnail pixels only (the DPR-1 captures now use 480w) plus text antialiasing. Layout, design and copy are unchanged. The new AR full-page capture renders all nine thumbnails. |

**Gates on the final `out/`:**
- `INDEXING_APPROVED = false`;
- `APPROVED_LAUNCH_HOSTS = []`;
- 0 non-null URLs and 0 `publicLaunchApproved: true`;
- `robots.txt` → `Disallow: /`;
- 36/36 HTML files carry noindex;
- 0 canonical and 0 hreflang;
- the only off-site origin is `https://iyc.global`;
- no diff to the configuration since `c0027d8`.

**Unchanged:** routes, copy, alt text, captions, design and launch restrictions.

### 8.6 Round 3: detail-page pager prefetch and final regression

**Change.** In `src/app/[locale]/showcase/[slug]/page.tsx`, the previous and next `<Link>`s get `prefetch={false}`, with a one-line comment. Everything else is unchanged:
- the "back to showcase" link;
- every other link;
- client-side navigation;
- the page's own eager, preloaded hero.

**Test.** A new E2E test loads `/en/showcase/nerivane/` and scrolls to the bottom. It checks that the page makes 0 neighbour RSC fetches and requests exactly one media file, its own hero. It then clicks next, lands on `/en/showcase/sahn/` and checks that the eager hero decodes, then clicks prev back to `/en/showcase/nerivane/`.

**Final measurement.** Same harness and profiles. Data is in `docs/content-closure-media.json` → `final`.
- Every detail page now loads **exactly one image**, its own hero, in all 28 detail rows. Before, it was 1–3 depending on prefetch timing.

| Profile | `/ar/showcase/nerivane/` fully scrolled, before → after |
|---|---|
| Desktop @1.25 / @1.5 | 350.1 → 82.1 KB |
| Phones @2 | 350.1 → 45.6 KB |
| Phones @3 | 350.1 → 62.6 KB |
| Phones @1 | 121.7 → 16.0 KB |

- Home and showcase rows are identical to §8.4.
- Every image decoded.

**Final regression on the committed code** (Node 24.21.0; `npm ls` exits 0; lockfile unchanged):

| Check | Result |
|---|---|
| `validate:catalogue` | 12 items, 9 approved images, 0 launchable demos, 0 approved hosts |
| `lint` / `typecheck` | pass / pass |
| `test:unit` | **43/43** |
| `build` | pass, 36 HTML routes |
| `measure` | largest initial JS 140.1 KB gzip (budget 250 KB) |
| `test:e2e`, first run (default workers, load average 9–15) | 89/90 |
| `test:e2e`, full re-run | **90/90** |

**About the one failure in the first E2E run.** The failing test was `site.spec.ts:184` ("language switching preserves the detail page"). It stayed on `/en/` after clicking the Arabic link.
- The test passed 10 times out of 10 on repeat, and the whole suite passed on the next run.
- The language switch is a plain anchor with its own click handler, and this change does not touch it.
- It is the same hydration-timing race seen under load in round 1.

**Gates on the final `out/`:**
- `INDEXING_APPROVED = false`;
- `APPROVED_LAUNCH_HOSTS = []`;
- 0 non-null URLs and 0 `publicLaunchApproved: true`;
- `robots.txt` → `Disallow: /`;
- 36/36 HTML files carry noindex;
- 0 canonical and 0 hreflang;
- the only off-site origin is `https://iyc.global`;
- no diff to the configuration since `c0027d8`.

## 9. Exact changes (committed, §12)

| File | Change |
|---|---|
| `src/content/catalogue.ts` | `variants` set to 480/720/960/1200w; D04/D06 provisional arguments removed; doc comment updated |
| `src/components/ProjectCard.tsx` | `prefetch={false}` and a one-line comment |
| `src/app/[locale]/showcase/[slug]/page.tsx` | `prefetch={false}` on the prev/next pager links and a one-line comment |
| `tests/unit/media.test.ts` | provisional test replaced; derived-variant trace test added |
| `tests/e2e/media.spec.ts` | provisional and srcset tests rewritten; card-prefetch and pager-prefetch navigation tests added |
| `public/media/showcase/*/thumbnail-{480w,960w,1200w}.webp` | 27 new files |
| `docs/MEDIA_ADDENDUM_20261201.json` and `.sha256` | new: the checksummed addendum |
| `docs/MEDIA_PROVENANCE.json` | Additions: `content_closure`, `addenda`, 27 file records, and D04/D06 final approval with `provisional: false`. Policy line scoped to the integration task. Refresh instructions marked resolved. |
| `docs/RELEASE_GATE_CHECKLIST.md` | D04/D06, responsive images and prefetch moved to "resolved for internal preview"; every public gate still open |
| `docs/MEDIA_HANDOFF_REQUEST.md` | marked superseded by the owner decisions |
| `docs/content-closure-media.json` | round 1 data plus round 2 before/after |
| `docs/CONTENT_CLOSURE_REPORT.md` | this report |

No dependency, route, layout, copy or configuration changed.

## 10. Still open (owner)

All of these are public-release gates in `RELEASE_GATE_CHECKLIST.md`:
- public-release approval;
- host access control;
- domain;
- AI-imagery rights for D01 and D03–D06;
- native Arabic review;
- trademark clearance;
- D07 framing review;
- launch URLs;
- indexing.


## 11. Backup and rollback

- **Backup:** `/media/chehab/Data/Projects/iyc-demos/iyc-content-closure-20261201/`.
  - `round1/`: patch and files from the HOLD state.
  - `round2/`:
    - `changes.patch`;
    - `untracked/`, including the 27 media files;
    - `logs/`;
    - `scripts/`, including `derive.py` with the exact recipe;
    - `screenshots/`;
    - `STATE.txt`;
    - `SHA256SUMS`.
- **Rollback:**
  - Before a merge: leave the commit unmerged, or run `git reset --keep 33e353a` on this branch.
  - After a merge: `git revert <closure commit>`.

- **Partial rollback:**
  - To keep the variants but restore prefetch, revert the `prefetch={false}` props in `ProjectCard.tsx` and the detail page.
  - To return D04/D06 to provisional, re-add the two `true` arguments and revert the matching test and provenance fields.

## 12. Commit

One local commit on `worktree-content-integration`, parent `33e353a`. It contains only the reviewed content-integration changes listed in §9. There was no merge into `claude/trusting-hopper-wjdnn4` (main), no push, no deploy and no publication. The commit SHA is recorded in the final hand-off message and in `git log`; a commit cannot contain its own hash.
