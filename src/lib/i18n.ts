import { LOCALES, type Locale } from '../content/types.ts';

export const DEFAULT_LOCALE: Locale = 'en';

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

export function dirOf(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'ar' : 'en';
}

/** Build an internal path with trailing slash, e.g. href('ar', 'showcase', 'ilvane') -> '/ar/showcase/ilvane/'. */
export function href(locale: Locale, ...segments: string[]): string {
  const rest = segments.filter(Boolean).join('/');
  return rest ? `/${locale}/${rest}/` : `/${locale}/`;
}

/**
 * Swap the locale prefix of an internal path, preserving the rest of the path
 * (and any query string / hash passed in).
 */
export function swapLocaleInPath(pathWithQuery: string, target: Locale): string {
  const match = /^\/(en|ar)(?=\/|$|\?|#)/.exec(pathWithQuery);
  if (!match) return href(target);
  const rest = pathWithQuery.slice(match[0].length);
  return `/${target}${rest.startsWith('/') ? rest : `/${rest}`}`;
}
