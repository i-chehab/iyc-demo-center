# Upstream finding: IYC website does not apply its brand fonts

Target repository: the IYC corporate website (`/media/chehab/Data/Projects/iyc`, revision `84f8d4eaaca2bfe09dbeddc24c1efc4daca9a625`). **Not modified by this project.** This note exists so the finding can be filed and fixed there separately.

Source of the facts below: handoff `IYC-DESIGN-HANDOFF/DESIGN_SYSTEM.md` §0.1 and §4.6, which records computed-style measurements on the website's production static build (`out/`, built 2026-10-06). It was **not verified against the deployed site** (the handoff states the live site was not inspected).

## Summary

The production build never applies Sora, Inter or JetBrains Mono. Every element falls back to `system-ui`, so visitors without those fonts installed see system sans-serif instead of the brand typography.

## Cause

`--iyc-font-display`, `--iyc-font-body` and `--iyc-font-mono` are declared twice at equal specificity (0,1,0):

1. by `next/font` (`src/app/layout.tsx` lines 14-32, `variable: '--iyc-font-display|body|mono'`), as a class on `<html>`: `.__variable_bc97e8{--iyc-font-display:"__Sora_bc97e8","__Sora_Fallback_bc97e8"}`;
2. by `design-system/tokens/tokens.css` on `:root`: `--iyc-font-display:'Sora',system-ui,sans-serif`.

In the compiled stylesheet the class rule sits at byte offset 3619 and `:root` at 13531, so `:root` wins.

## Evidence (as recorded in the handoff)

- `getComputedStyle(h1).fontFamily === "Sora, system-ui, sans-serif"`.
- All 46 `FontFace` objects (43 brand + 3 metric-adjusted fallback faces) stay `unloaded`.
- The three `latin` files are still downloaded because `next/font` emits `<link rel=preload>` for them, so bytes are fetched and never used.

## Suggested fix (either one)

1. Give the `next/font` variables different names (for example `--font-sora`) and prepend them in the token stacks, placed after `tokens.css`: `:root { --iyc-font-display: var(--font-sora), 'Sora', system-ui, sans-serif; }`.
2. Self-host `assets/fonts/fonts.css` from the handoff, whose family names match `tokens.css` literally, and drop the `next/font` variable wiring.

Caution when stacking several `next/font` variables: each variable also contains that font's `fallback` list (ending in a generic family), so a later family in the same stack may never be reached. This project hit that with its Arabic faces; see `src/lib/fonts.ts`.

## Verification after fixing

`getComputedStyle(h1).fontFamily` starts with the brand family and `document.fonts` reports Sora/Inter/JetBrains Mono as `loaded`. The equivalent check for this project is in `tests/e2e/brand.spec.ts`.

## Related, lower severity (same handoff)

Shipped `Button`/`ButtonLink`/form controls remove the focus outline and keep only an 18% gold halo, weaker than the design system's own rule ("halo in addition to the outline"). This project keeps both.
