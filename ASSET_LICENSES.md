# Asset licences

This file lists every visual or typographic asset shipped by the IYC Demo Center build. Update it whenever an asset is added.

All brand assets below were imported from the IYC design handoff package (`IYC-DESIGN-HANDOFF/`, source revision `84f8d4eaaca2bfe09dbeddc24c1efc4daca9a625` of the IYC website repository). Every file's SHA-256 was verified against the package manifest before import (168 of 168 matched). The handoff package itself is not tracked in this repository.

## Fonts (self-hosted, bundled at build time)

No font is requested from a third-party service at runtime. Next.js copies the files into `out/_next/static/media/`. The licence texts ship with the site at `/licenses/fonts/` (`public/licenses/fonts/`) so they travel with the fonts, as the OFL requires. No font declares a Reserved Font Name.

| Family | Files in `src/assets/fonts/` | Origin | Licence | Copyright (embedded in the font) |
|---|---|---|---|---|
| Sora (variable, wght 400–800) | `sora/Sora-latin-variable.woff2` | Handoff, unmodified (the website's served Google Fonts latin subset) | SIL OFL 1.1 | 2019 The Sora Project Authors (github.com/sora-xor/sora-font) |
| Inter (variable, used 400–600) | `inter/Inter-latin-variable.woff2` | Handoff, unmodified | SIL OFL 1.1 | 2016 The Inter Project Authors (github.com/rsms/inter) |
| JetBrains Mono (variable, used 400–500) | `jetbrains-mono/JetBrainsMono-latin-variable.woff2` | Handoff, unmodified | SIL OFL 1.1 | 2020 The JetBrains Mono Project Authors (github.com/JetBrains/JetBrainsMono) |
| Noto Kufi Arabic (Regular 400, Bold 700) | `noto-kufi-arabic/NotoKufiArabic-{Regular,Bold}-subset.woff2` | Derived from the handoff's print-pipeline TTFs (`assets/fonts/arabic-print-only/`) | SIL OFL 1.1 | Google LLC / The Noto Project Authors |
| Noto Naskh Arabic (Regular 400, Bold 700) | `noto-naskh-arabic/NotoNaskhArabic-{Regular,Bold}-subset.woff2` | Derived from the same TTFs | SIL OFL 1.1 | Google LLC / The Noto Project Authors |

**Modification note (Noto faces).** The two Noto families were subset to Arabic code points (U+0600–06FF, 0750–077F, 08A0–08FF, FB50–FDFF, FE70–FEFC, 200C–200F, 2010–2011, 00A0, 0640, 25CC) and converted to WOFF2 with `pyftsubset` (fonttools 4.61.1, `--layout-features='*' --no-hinting --desubroutinize`). Glyph outlines and OpenType shaping features are unchanged; only unused glyphs and hinting were removed. The OFL permits this; the font name tables are intact.

The previous build's `@fontsource` packages (Fraunces, Instrument Sans, Noto Naskh Arabic variable, IBM Plex Sans Arabic) were removed from `package.json`. Fraunces and Instrument Sans are not IYC brand fonts.

## Brand identity

| Asset | Location | Origin | Notes |
|---|---|---|---|
| IYC horizontal logo, white, no descriptor | `public/brand/iyc-logo-white.webp` (600×218) | Handoff `assets/logos/website-runtime/iyc-logo-white.webp`, unmodified | The variant the corporate header and footer use on a dark ground. Never recoloured, stretched or boxed. |
| Favicon (multi-resolution 16/32/48) | `src/app/favicon.ico` | Handoff `assets/icons/favicon/favicon.ico`, unmodified | |
| Favicon (vector) | `src/app/icon.svg` | Handoff `assets/icons/favicon/favicon.svg`, unmodified | Auto-traced from the raster master (handoff caveat). |
| Apple touch icon | `src/app/apple-icon.png` (180×180) | Handoff `assets/icons/favicon/apple-icon-180x180.png`, unmodified | The handoff's `app-icons/` set is 2-bit colormap and was not used. |

Ownership: these are IYC's own brand assets used on an IYC-owned property. The handoff records no designer agreement or authorship statement for the logo, so confirm authorship/IP with the founder before any third-party redistribution of the logo files. The logo must not be recreated or altered.

**Not imported:** stacked lockup (does not exist upstream), PNG/SVG logo ladders (not needed), OG card and hero poster (the site is noindex and the hero is an original illustration), web manifest and Android/Play icons (no installable app), the 3D hero code (not exported upstream).

## Graphics

| Asset | Source | Licence |
|---|---|---|
| "Preview unavailable" placeholder artwork (`src/components/PreviewArt.tsx`) | Original inline SVG written for this repository; deterministic per item code. Recoloured to the IYC green palette. | Part of this repository (owner's code) |
| Home hero illustration, category glyphs, iso grid (`src/components/HeroOrnament.tsx`, `Iso.tsx`) | Original inline SVG. The projection maths and face-lighting convention are adapted from the IYC website's own `IsoKit` (handoff `references/snippets/site-chrome/IsoKit.tsx`, IYC-authored). | Part of this repository / IYC-authored |
| Arrow, lock, menu and status icons | Original inline SVG / CSS (1.5px stroke, `currentColor`, per the IYC icon convention) | Part of this repository |

## Not included

- No photographs, screenshots, stock images, icon libraries or AI-generated images.
- No assets scraped or copied from any IYC demo or other website.
- Approved demo screenshots will be added later under `public/media/showcase/<slug>/` (see `docs/CATALOGUE.md`). Record each one's source and approval in this file when it's added.
