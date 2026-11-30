import type { Metadata } from 'next';
import { INDEXING_APPROVED, SITE_URL } from '../config/site.ts';
import type { Locale } from '../content/types.ts';
import { href } from './i18n.ts';

export const ROBOTS: Metadata['robots'] = INDEXING_APPROVED
  ? { index: true, follow: true }
  : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } };

/**
 * Route-level metadata. Canonical and hreflang alternates are emitted only
 * when a real https SITE_URL is configured; otherwise they are omitted rather
 * than guessed.
 */
export function pageMetadata(opts: {
  locale: Locale;
  segments: string[];
  title: string;
  description: string;
  absoluteTitle?: boolean;
}): Metadata {
  const { locale, segments, title, description, absoluteTitle } = opts;
  const meta: Metadata = {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    robots: ROBOTS,
  };
  if (SITE_URL) {
    meta.metadataBase = new URL(SITE_URL);
    meta.alternates = {
      canonical: `${SITE_URL}${href(locale, ...segments)}`,
      languages: {
        en: `${SITE_URL}${href('en', ...segments)}`,
        ar: `${SITE_URL}${href('ar', ...segments)}`,
        'x-default': `${SITE_URL}${href('en', ...segments)}`,
      },
    };
  }
  return meta;
}
