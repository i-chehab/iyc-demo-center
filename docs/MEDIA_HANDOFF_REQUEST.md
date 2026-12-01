# Media handoff request: Demo Center (2026-12-01)

**From:** Demo Center content closure (`worktree-content-integration` @ `33e353a`).
**To:** whoever owns the media handoff (release-preparation or final-corrections workstream) and the owner.
**Status: superseded by the owner decisions of 2026-12-01.** Both requests were resolved without a new external handoff:
- **Request 1:** the owner authorized deriving the variants from the verified originals.
- **Request 2:** the owner approved D04/D06 as final for internal preview.

See `docs/MEDIA_ADDENDUM_20261201.json` and `CONTENT_CLOSURE_REPORT.md` §8. This request is kept as the record of what was asked.

The Demo Center imports only files listed in a checksummed manifest. It does not create, re-encode or take files from another workstream's worktrees or screenshot folders.

## Request 1: 960w thumbnail derivatives (D01–D09) for phones

**Why.** Phones at DPR 2–3 (360–412 CSS px) get the 1440w file because 720w is too narrow for them. Fully scrolled, the mobile showcase then loads 802.4 KB of thumbnails (9 × 1440w).

A synthetic browser probe used the real `sizes` attribute with dummy candidates. With a 960w candidate added:
- **Chromium switches to 960w** for the cards on DPR-2 devices (375 and 390 px phones, 768 px tablet, 1440 px desktop at 2×), and for detail images on DPR-2 phones.
- **It keeps 1440w** on DPR 2.625–3 phones (360@3, 390@3, 412@2.625). Those phones need 1080 device px or more.

The bytes saved cannot be stated until the files exist. Measurements are in `CONTENT_CLOSURE_REPORT.md` §4 and `docs/content-closure-media.json`.

**Deliver** a new folder, leaving the existing handoff in place:

| Field | Requirement |
|---|---|
| Files | `webp/D0x-<slug>-thumbnail-960w.webp`, one each for D01–D09 |
| Pixels | exactly 960×600 (16:10), downscaled only |
| Source | the **same original** as the existing 1440w/720w files. Its SHA-256 is listed below. For D07, use the same top 1440×900 viewport region. |
| Encoding | the same encoder and settings as the existing derivatives (WebP quality 82), recorded in the manifest (tool, version, parameters) |
| Manifest | per file: `file`, `width`, `height`, `bytes`, `sha256`, `derived_from` (original file and SHA-256). Also the SHA-256 of the manifest itself. |
| Authorization | one line stating the files are authorized for the Demo Center owner-review preview. This is not public release. |

| ID | Original (existing handoff) | SHA-256 |
|---|---|---|
| D01 | `originals/D01-ilvane-thumbnail.png` (1440×900) | `2334ff3910885c0ce79fa13412ab8d04a950238f256f95fb993b552506459bf8` |
| D02 | `originals/D02-ostrel-thumbnail.jpg` (2880×1800) | `a5a42ab7a6ded390e18cef77d87ae45febd310e963b4b5c76fafe02e47f1a3ab` |
| D03 | `originals/D03-nawra-thumbnail.jpg` (1440×900) | `40a0b7ecff6ee4fcdc4789fdeccd6477720685df38ffdd370caca891a498308d` |
| D04 | `originals/D04-nerivane-thumbnail.png` (1440×900) | `4eedb652009a875c44726cc3274dd2e7baede9968a33b57448b0d6c9216020e1` |
| D05 | `originals/D05-sahn-thumbnail.jpg` (2880×1800) | `f3bf48b3469008fe95fe304b6e72e9731ce2e5e1ab124e2c171f2c09ad630bb2` |
| D06 | `originals/D06-aelvora-thumbnail.png` (1440×900) | `90f3d8bc341852ac04df2492d4af53cb4298b79906e8c353d92a2f0cd277623b` |
| D07 | `originals/D07-tessaline-thumbnail.jpg` (1440×5086, top 1440×900) | `3b3f210f885e3bedc362653dc25a8c126020e85dba451cd9a1235373d9c794ac` |
| D08 | `originals/D08-orrery-thumbnail.png` (2880×1800) | `3f33b513eaa8214f08e32c6de6f384e780bc8936d9955c6afd67966107476600` |
| D09 | `originals/D09-halation-thumbnail.png` (1440×900) | `9d49fdafe0519d77a7bfc31c4b16b1ce4f991426d2d238c51ebd7bd4dca0438f` |

Existing handoff: `iyc-release-preparation-20261201-003620/demo-center-media-handoff/`. Its `MEDIA_MANIFEST.json` SHA-256 is `0fa296f8af8a8ed399951525412d253256ea4dc37e87c031cc4d5225811df7fe`.

**On receipt the Demo Center will:**
1. Verify every hash, size and dimension against the manifest.
2. Import the files byte-identical as `public/media/showcase/<slug>/thumbnail-960w.webp`.
3. Add them to `variants`. This is one line in the `thumbnail()` helper, and the validator already accepts any variant narrower than `src`.
4. Record them in `MEDIA_PROVENANCE.json`.
5. Re-run the full gate, including browser `currentSrc` checks at DPR 1, 2, 2.625 and 3.

## Request 2: D04 and D06 thumbnails: confirm final, or supply replacements

**Current evidence.** Everything was checked read-only.
- `iyc-final-corrections-20261201-183731/demo-center-media-handoff/README.md` (SHA-256 `daf1783e08d090fb44ccbfe1f6193cc50158b3df4a7bf1034c734619cbd18e47`) states: "No Demo Center media file is superseded." This is a statement only. It has no manifest, no checksums and no owner approval.
- An object-store diff agrees with it:
  - **D04** `e9395d7..0014352`: only `src/app/globals.css`, in a new `@media (min-width: 901px) and (max-width: 1099px)` rule.
  - **D06** `5b25844..2096e32`: a CTA rule inside `@media (max-width: 400px)` scoped to `:lang(en)`, and a header change for `/explore` only. The other files are licence texts.
  - The thumbnail source blobs are unchanged at the fix heads: D04 `af3a0ac4…`, D06 `2732ca1b…`.
- The README references `FINAL_CORRECTIONS_REPORT.md`, but that file does not exist anywhere under `iyc-demos/`.

**Needed.** Provide either A or B:
- **A, if the images are final.** A manifest addendum containing:
  - the existing thumbnail SHA-256s: D04 original `4eedb652…020e1`, D06 original `90f3d8bc…7623b`;
  - the fix-head commits `00143523dd6b31ae72f139c1d9e5254f64a33c5d` (D04) and `2096e32c3c4eca31804db09e4bba71fd7d0f475a` (D06);
  - a statement that the 1440×900 EN home hero is pixel-identical at those heads;
  - **owner confirmation** that the thumbnails are final.

  The Demo Center then drops the `provisional` flag (two `true` arguments in `catalogue.ts`, plus the matching unit test and provenance fields).
- **B, if the images should change.** New captures from the fix heads, delivered under the Request 1 contract: original, 1440w, 720w and, if Request 1 is accepted, 960w, with EN/AR alt text.

## Not requested

The Demo Center does not ask for any of the following, and none should be implied:
- public-release approval;
- AI-imagery rights review;
- trademark clearance;
- Arabic review.

These remain separate owner gates (`RELEASE_GATE_CHECKLIST.md`).
