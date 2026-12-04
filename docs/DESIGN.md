# Design notes: IYC Demo Center

> **Superseded visually.** The palette, typography, wordmark and component descriptions below describe the original editorial design (Fraunces, `#D4AF37`, text wordmark). The application now follows the IYC corporate design system; see [BRAND_ALIGNMENT_REPORT.md](BRAND_ALIGNMENT_REPORT.md). Information architecture, status model, RTL approach and accessibility decisions below still apply.

## Intent

The hub should read like an **exhibition catalogue**, not an admin dashboard. Entries are numbered (D01–D09, P01–P03), grouped into three chapters (I, II, III), and set in editorial typography with generous whitespace. It deliberately avoids a uniform grid of twelve tiles.

## Palette (design tokens in `src/styles/globals.css`)

| Token | Value | Use |
|---|---|---|
| `--ink` | `#0a0c0b` | Page background (near-black) |
| `--ink-2` / `--ink-3` | `#111513` / `#18201c` | Panels, footer, media frames |
| `--green` | `#0F3D2E` | Preview ribbon, status explainer, access panel, contact band |
| `--green-2` / `--green-line` | `#135039` / `#2a6b52` | Graphic fills and borders on green |
| `--gold` | `#D4AF37` | Restrained accent: eyebrows, numerals, codes, rules, primary buttons, focus ring |
| `--text` | `#f2f0ea` | Body text (warm white) |
| `--muted` | `#b5b8b1` | Secondary text |
| `--white` | `#ffffff` | Wordmark |

Measured contrast ratios (WCAG relative luminance, computed in this session):

| Pair | Ratio |
|---|---|
| text / ink | 17.22 |
| muted / ink | 9.77 |
| muted / ink-2 | 9.17 |
| gold / ink | 9.33 |
| gold / green | 5.78 |
| text / green | 10.67 |
| ink text on gold button | 9.33 |
| search placeholder `#8f938c` / ink-2 | 5.89 |

Gold is **never used as text on white or ivory** (it would fail contrast). The site uses only a dark theme (`color-scheme: dark`).

## Typography

| Role | Latin | Arabic |
|---|---|---|
| Display | Fraunces (variable, with italic numerals) | Noto Naskh Arabic |
| Body | Instrument Sans | IBM Plex Sans Arabic |

- The fonts are self-hosted via `next/font/local` from `@fontsource` packages, with no requests to third-party font services.
- The Arabic faces carry a `unicode-range`, so English pages don't download them unless Arabic glyphs are rendered (for example the "العربية" switch label).
- On `:lang(ar)` the font stacks put the Arabic face first. Line-height rises to 1.8 for body text and about 1.35–1.45 for headings. Uppercase transforms and letter-spacing are switched off.
- Concept brand names (ILVANE, QUIRELL…) stay in Latin script inside Arabic text and are wrapped in `<bdi>` for correct bidirectional ordering.

## Layout and RTL

- Mobile-first. Breakpoints are at 640, 720, 760, 860 and 960 px. The gutter is `clamp(16px, 4vw, 48px)`, so it's 16px at phone width.
- **Logical properties only** (`margin-inline-start`, `border-inline-start`, `inset-inline-*`), so `dir="rtl"` mirrors the layout without overrides. The only RTL-specific rules mirror the arrow icon and the hover gradient on catalogue rows.
- Each locale has its own root layout. `<html lang dir>` is correct in the static HTML, not patched in after load.

## Components and patterns

- **Header:** a green preview ribbon, a text wordmark ("IYC | Demo Center"; no official logo was supplied), primary nav and a language switch. Below 960px the nav becomes a disclosure panel: a real `<button>` with `aria-expanded`/`aria-controls` that closes on Escape and on navigation, and returns focus to the button.
- **Showcase explorer:** a search field (`role="search"`), category and status as native radio groups styled as pills, a result count in a `role="status"` live region, chapters per category, and rows with a stretched heading link. The empty state has a reset button.
- **Placeholder media:** original abstract SVG motifs, one family per category (an arch with text lines for websites, orbits for interactive work, a module grid for systems). Each is deterministic per code and always labelled "Preview unavailable / Approved screenshots will be added later". The motifs are not depictions of the demos.
- **Detail page:** a facts list (`<dl>`), placeholder or approved image, then the business context, demonstrated features (or *planned scope*), the demonstration path, and limitations and caveats in a gold-ruled panel. A sticky aside holds the **Access** panel, the related service and a concept note. Previous/next links sit at the bottom.
- **Status badges:** a filled gold dot for a demo edition and a hollow dot for in preparation. The full label is always written out, so colour is never the only signal.

## Motion

- Motion is restrained: colour and border transitions (150–200 ms), a 4 px arrow nudge on hover, and a one-time 1.6 s stroke draw on one ring of the hero ornament.
- `prefers-reduced-motion: reduce` sets transitions and animations to ~0 and turns off smooth scrolling (tested).
- The ornament draw animation only exists inside `prefers-reduced-motion: no-preference`.
- There is no parallax, scroll-jacking, autoplay video or 3D.

## Status model (public)

| Status | Shown as | Meaning |
|---|---|---|
| `demo-edition` | "Demo edition · release pending" / "نسخة عرض · بانتظار اعتماد النشر" | A self-initiated demo edition exists. It isn't publicly released and final screenshots are pending. |
| `in-preparation` | "In preparation" / "قيد الإعداد" | A planned demo, not completed. Scope may change. |
| Preview media (independent) | "Preview unavailable" | No approved image yet. |
| Launch (independent) | "Live demo not yet released" / "Demo in preparation" | No approved, allowlisted https URL. |

The internal note that D01–D06 imagery is "in production" and D07–D09 visual scope is "frozen" is **not** shown publicly. Every item displays the same neutral "Preview unavailable" label until an approved image is configured.
