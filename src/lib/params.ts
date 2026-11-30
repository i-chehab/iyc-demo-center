import { notFound } from 'next/navigation';
import type { Locale } from '../content/types.ts';
import { isLocale } from './i18n.ts';

export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}
