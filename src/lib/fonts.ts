import localFont from 'next/font/local';

/*
 * IYC brand fonts, self-hosted (SIL OFL 1.1; texts in /public/licenses/fonts).
 * No request ever leaves the origin. Licences and provenance: ASSET_LICENSES.md.
 *
 * Variable names are deliberately NOT --iyc-font-*: the corporate website
 * redefines those on <html> and loses to tokens.css at equal specificity, so
 * its brand fonts never apply (handoff DESIGN_SYSTEM §4.6). Here the generated
 * families are prepended to the token stacks in src/styles/iyc/base.css.
 *
 * Latin faces: Sora (display), Inter (body/UI), JetBrains Mono (eyebrows/meta).
 * Arabic faces (IYC's Arabic print precedent): Noto Kufi Arabic for headings
 * and labels, Noto Naskh Arabic for body. Both are subset to Arabic code
 * points and carry a unicode-range, so a locale downloads them only when it
 * renders Arabic glyphs. They carry no bundled fallback: next/font writes each
 * font's fallback list (ending in a generic family) into its CSS variable, which
 * would swallow Latin text before the brand Latin faces in a combined stack.
 */
// next/font options must be literals (statically evaluated), so the unicode-range is repeated below.
export const fontSora = localFont({
  src: [{ path: '../assets/fonts/sora/Sora-latin-variable.woff2', weight: '400 800', style: 'normal' }],
  variable: '--font-sora',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'sans-serif'],
});

export const fontInter = localFont({
  src: [{ path: '../assets/fonts/inter/Inter-latin-variable.woff2', weight: '400 600', style: 'normal' }],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'sans-serif'],
});

export const fontMono = localFont({
  src: [{ path: '../assets/fonts/jetbrains-mono/JetBrainsMono-latin-variable.woff2', weight: '400 500', style: 'normal' }],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: false,
  fallback: ['ui-monospace', 'monospace'],
});

export const fontKufi = localFont({
  src: [
    { path: '../assets/fonts/noto-kufi-arabic/NotoKufiArabic-Regular-subset.woff2', weight: '400', style: 'normal' },
    { path: '../assets/fonts/noto-kufi-arabic/NotoKufiArabic-Bold-subset.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-kufi',
  display: 'swap',
  preload: false,
  adjustFontFallback: false, // no bundled fallback: see the stack note in styles/iyc/base.css
  declarations: [{ prop: 'unicode-range', value: 'U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFC, U+200C-200F, U+2010-2011, U+00A0, U+0640, U+25CC' }],
});

export const fontNaskh = localFont({
  src: [
    { path: '../assets/fonts/noto-naskh-arabic/NotoNaskhArabic-Regular-subset.woff2', weight: '400', style: 'normal' },
    { path: '../assets/fonts/noto-naskh-arabic/NotoNaskhArabic-Bold-subset.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-naskh',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFC, U+200C-200F, U+2010-2011, U+00A0, U+0640, U+25CC' }],
});

export const fontVariables = [fontSora, fontInter, fontMono, fontKufi, fontNaskh].map((f) => f.variable).join(' ');
