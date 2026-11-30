import type { Locale } from '@/content/types';
import type { Dictionary } from '@/content/dictionary';
import { otherLocale } from '@/lib/i18n';
import { HeaderNav } from './HeaderNav';
import { LanguageSwitch } from './LanguageSwitch';
import { Wordmark } from './Wordmark';

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <header className="site-header">
      <p className="preview-ribbon">{dict.previewRibbon}</p>
      <div className="site-header__inner container">
        <Wordmark locale={locale} label={dict.wordmarkLabel} accessibleName={`${dict.siteName} — ${dict.nav.home}`} />
        <HeaderNav locale={locale} labels={dict.nav} />
        <LanguageSwitch target={otherLocale(locale)} label={dict.nav.switchTo} ariaLabel={dict.nav.switchToLabel} />
      </div>
    </header>
  );
}
