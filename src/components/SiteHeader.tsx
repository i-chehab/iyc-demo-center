import type { Locale } from '@/content/types';
import type { Dictionary } from '@/content/dictionary';
import { OFFICIAL_SITE_URL } from '@/config/site';
import { otherLocale } from '@/lib/i18n';
import { HeaderNav } from './HeaderNav';
import { LanguageSwitch } from './LanguageSwitch';
import { Wordmark } from './Wordmark';

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <>
      <p className="preview-ribbon">{dict.previewRibbon}</p>
      <HeaderNav
        locale={locale}
        labels={dict.nav}
        brand={<Wordmark locale={locale} label={dict.wordmarkLabel} accessibleName={`${dict.siteName} — ${dict.nav.home}`} />}
      >
        <LanguageSwitch target={otherLocale(locale)} label={dict.nav.switchTo} ariaLabel={dict.nav.switchToLabel} />
        <a href={OFFICIAL_SITE_URL} className="button button--secondary button--sm" rel="noopener">
          {dict.nav.contact}
          <span className="visually-hidden"> {dict.externalLinkHint}</span>
        </a>
      </HeaderNav>
    </>
  );
}
