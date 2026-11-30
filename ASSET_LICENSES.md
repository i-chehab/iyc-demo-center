# Asset licences

This file lists every visual or typographic asset shipped by the IYC Demo Center build. Update it whenever an asset is added.

## Fonts (self-hosted, bundled at build time)

The fonts are installed from npm (`@fontsource` packages, pinned in `package-lock.json`). Next.js copies them into `out/_next/static/media/`. No font is requested from a third-party service at runtime. The licence details below come from each package's `package.json` (`license` field) and bundled `LICENSE` file.

| Family | npm package (version) | Files used | Licence | Copyright (from bundled LICENSE) |
|---|---|---|---|---|
| Fraunces (variable, wght) | `@fontsource-variable/fraunces` 5.3.0 | latin normal + italic | SIL OFL 1.1 | The Fraunces Project Authors (github.com/undercasetype/Fraunces) |
| Instrument Sans (variable, wght) | `@fontsource-variable/instrument-sans` 5.3.0 | latin normal | SIL OFL 1.1 | The Instrument Sans Project Authors (github.com/Instrument/instrument-sans) |
| Noto Naskh Arabic (variable, wght) | `@fontsource-variable/noto-naskh-arabic` 5.3.0 | arabic subset | SIL OFL 1.1 | The Noto Project Authors (github.com/notofonts/arabic) |
| IBM Plex Sans Arabic | `@fontsource/ibm-plex-sans-arabic` 5.3.0 | arabic subset, 400 and 600 | SIL OFL 1.1 | IBM Corp. |

The full licence texts are in `node_modules/<package>/LICENSE` after `npm ci`. The SIL OFL 1.1 allows bundling and redistributing the fonts with software. The fonts themselves may not be sold on their own.

## Graphics

| Asset | Source | Licence |
|---|---|---|
| "Preview unavailable" placeholder artwork (`src/components/PreviewArt.tsx`) | Original inline SVG written for this repository. Abstract geometry generated deterministically from each item code. | Part of this repository (owner's code) |
| Home hero ornament (`src/components/HeroOrnament.tsx`) | Original inline SVG written for this repository | Part of this repository |
| Arrow, lock and status icons | Original inline SVG / CSS | Part of this repository |
| "IYC" wordmark | Plain text in Fraunces. **This is not the official IYC logo**, which has not been supplied. | — |

## Not included

- No photographs, screenshots, stock images, icon libraries or AI-generated images.
- No assets scraped or copied from any IYC demo or other website.
- Approved demo screenshots will be added later under `public/media/showcase/<slug>/` (see `docs/CATALOGUE.md`). Record each one's source and approval in this file when it's added.
