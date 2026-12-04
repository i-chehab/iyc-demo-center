# Catalogue: adding approved screenshots and demo URLs

All showcase content comes from **one typed file**:

```
src/content/catalogue.ts
```

Pages, filters, detail routes, home features and service cross-links are all generated from it. You add an approved image or a launch link by editing **one item's `preview` or `launch` block**, plus the site-wide host allowlist for launches. You never edit page code for this.

Current state: D01–D07 and D09 show thumbnails (screenshots of the concept demos; `docs/MEDIA_PROVENANCE.json`), D04 and D06 final for internal preview since 2026-12-01. D08 (renamed ORRERY → QUIRELL on 2026-12-04) and P01–P03 keep the placeholder until a QUIRELL screenshot is supplied. No launch URL is set anywhere.

Nothing here makes a demo public by default. Every item starts with:

```ts
preview: PREVIEW_PENDING,        // src: null, approved: false
launch:  LAUNCH_NOT_RELEASED,    // url: null, publicLaunchApproved: false
```

---

## 1. Schema (from `src/content/types.ts`)

| Field | Type | Notes |
|---|---|---|
| `code` | `D01`…`D09`, `P01`…`P03` | Must match `^[DP]\d{2}$` and be unique. |
| `slug` | string | Lowercase letters, digits, single hyphens. Used in URLs (`/en/showcase/<slug>/`). Don't change a slug once it has been shared. |
| `name` | `{ en, ar }` | Concept brand names stay in Latin script in both locales. |
| `category` | `premium-websites` \| `interactive-experiences` \| `business-systems` | The three-part taxonomy. |
| `status` | `demo-edition` \| `in-preparation` | See the status model in `docs/DESIGN.md`. |
| `featured` | boolean | Featured on the home page (currently D01, D07 and D08). |
| `sector`, `summary`, `context` | `{ en, ar }` | Both languages required. |
| `features`, `journey`, `caveats` | `{ en: string[], ar: string[] }` | EN and AR must have the same number of entries. `journey` may be empty only for `in-preparation`. |
| `keywords` | `{ en: string[], ar: string[] }` | Search aids. Both languages are searched on both locales, and counts may differ. |
| `preview` | `PreviewMedia` | See §2. |
| `launch` | `LaunchConfig` | See §3. |

---

## 2. Adding an approved screenshot

1. **Prepare the file.** Use WebP (preferred), AVIF, JPEG or PNG at a 16:10 ratio. 1600×1000 px is recommended. Keep it under about 250 KB. File names use lowercase letters, digits, `.`, `_` and `-`.
2. **Put it in exactly this folder**, where `<slug>` is the item's slug:

   ```
   public/media/showcase/<slug>/<file>
   ```

   Example: `public/media/showcase/ilvane/cover.webp`
3. **Edit the item** in `src/content/catalogue.ts`, replacing `preview: PREVIEW_PENDING,` with:

   ```ts
   preview: {
     src: '/media/showcase/ilvane/cover.webp',   // public path, no "public/" prefix
     width: 1600,                                 // the file's real pixel size
     height: 1000,
     alt: {
       en: 'ILVANE collection page showing three fragrance bottles on a stone plinth',
       ar: 'صفحة مجموعة ILVANE تعرض ثلاث قوارير عطر على قاعدة حجرية',
     },
     approved: true,                              // owner approval for display
   },
   ```

   The thumbnails use the `thumbnail(slug, disclosure, alt, provisional?)` helper in `catalogue.ts`, which fills these fields:

   | Field | Meaning |
   |---|---|
   | `variants` | Smaller encodes of the same image, same folder (`[{ src, width }]`), offered via `srcset`. Must be narrower than `src`. |
   | `disclosure` | Required with `src`. `concept-screenshot`, `ai-editorial`, `simulated-telemetry`, `local-retrieval` or `original-art`; drives the visible caption (short on cards and phones, with a note on wider detail pages). Use `ai-editorial` whenever the screenshot contains AI-generated imagery. |
   | `provisional` | The image may be superseded by a pending correction. Rendered as `data-provisional`, not shown to visitors. |
   | `approvalReference` | Required with `approved: true`. Pointer to the owner's instruction. Kept out of the client payload. |

   Record every imported file in `docs/MEDIA_PROVENANCE.json` (source commit/path, original and file SHA-256, dimensions). `tests/unit/media.test.ts` fails if a file in `public/media/` has no record or its hash differs.
4. Run `npm run build`. The pre-build validator (`scripts/validate-catalogue.ts`) **fails the build** if any of these is true:
   - `src` doesn't match `/media/showcase/<slug>/<file>.(webp|avif|jpg|jpeg|png)`
   - the folder isn't this item's slug
   - the file doesn't exist under `public/`
   - `alt.en` or `alt.ar` is empty
   - `approved: true` is set but `src` is `null`
   - a variant is outside the slug folder, missing, or not narrower than `src`
   - `disclosure` is missing, or `approvalReference` is missing on an approved image

An image only appears when `src` is set **and** `approved: true`. With `approved: false` the placeholder stays, so you can stage a file before approval.

The 16:10 detail frame applies to real images. Placeholders use a shallower frame on wide screens.

---

## 3. Adding an approved live-demo URL

A launch link is rendered **only** when all four checks pass:

1. The item has `publicLaunchApproved: true`.
2. The item has an explicit `url`. URLs are never inferred from a project name.
3. The URL is absolute `https://`, with no username or password, no non-default port, and a public-looking hostname (not an IP literal, `localhost`, single-label host, `.local`, `.internal`, `.lan`, `.home.arpa`, `.intranet` or `.corp`).
4. The URL's hostname is listed in **`APPROVED_LAUNCH_HOSTS`** in `src/config/site.ts`.

### Steps

1. In `src/config/site.ts`, add the authorised host:

   ```ts
   export const APPROVED_LAUNCH_HOSTS: readonly string[] = ['ilvane.<approved-domain>'];
   ```
2. In `src/content/catalogue.ts`, replace that item's `launch: LAUNCH_NOT_RELEASED,` with:

   ```ts
   launch: {
     url: 'https://ilvane.<approved-domain>/',
     publicLaunchApproved: true,
     approvalReference: 'Owner approval, <date>, <where recorded>',
   },
   ```
3. Run `npm run build`. If the link fails any rule, the build fails with the reason (`not-https`, `host-not-approved`, `has-credentials`, and so on). Items with `status: 'in-preparation'` cannot be approved for launch.

If anything is missing or fails, the detail page shows the honest non-clickable status: "Live demo not yet released" or "Demo in preparation". It never shows a dead button, an empty `href` or `#`.

> **Approving a link here doesn't make it safe to share.** Access control for the demo host, and for this hub itself, must be set up separately on the hosting platform before anything is shared. See `docs/REPORT.md`.

---

## 4. Checks to run after any catalogue change

```bash
npm run validate:catalogue
```

```bash
npm run test:unit
```

```bash
npm run build
```

```bash
npm run test:e2e
```

Two tests are expected to fail once you approve real images or URLs, because they assert the current release defaults:

- `tests/unit/catalogue.test.ts` → *"release defaults: no launch URLs, no launch approvals, images only for named items, no indexing"* (names D01–D07 and D09 in `APPROVED_MEDIA`)
- `tests/e2e/site.spec.ts` → *"launch gate (production defaults)"*

They exist so that an approval can't happen by accident. When the owner approves an item, update those tests in the same change to name the approved items explicitly. Don't delete or loosen them.

---

## 5. Other content

- Interface copy (navigation, labels, services, about) is in `src/content/dictionary.ts`.
- The release flags (`INDEXING_APPROVED`, `APPROVED_LAUNCH_HOSTS`, `SITE_URL` via `NEXT_PUBLIC_SITE_URL`) are in `src/config/site.ts`.
