import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { getDictionary } from '@/content/dictionary';
import { LOCALES } from '@/content/types';
import { fontVariables } from '@/lib/fonts';
import { dirOf } from '@/lib/i18n';
import { ROBOTS } from '@/lib/metadata';
import { resolveLocale } from '@/lib/params';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#0a0c0b',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return {
    title: { default: dict.siteName, template: `%s — ${dict.siteName}` },
    description: dict.home.metaDescription,
    robots: ROBOTS,
    referrer: 'no-referrer',
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return (
    <html lang={locale} dir={dirOf(locale)} className={fontVariables}>
      <body>
        <a className="skip-link" href="#main">
          {dict.skipToContent}
        </a>
        <SiteHeader locale={locale} dict={dict} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter locale={locale} dict={dict} />
      </body>
    </html>
  );
}
