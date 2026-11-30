import Link from 'next/link';
import type { Locale } from '@/content/types';
import type { Dictionary } from '@/content/dictionary';
import { OFFICIAL_SITE_URL } from '@/config/site';
import { href } from '@/lib/i18n';

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__mark">IYC</p>
          <p className="site-footer__statement">{dict.footer.statement}</p>
          <p className="site-footer__fine">{dict.footer.disclaimer}</p>
        </div>
        <nav className="site-footer__nav" aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="site-footer__heading">
            {dict.footer.explore}
          </h2>
          <ul>
            <li><Link href={href(locale)}>{dict.nav.home}</Link></li>
            <li><Link href={href(locale, 'showcase')}>{dict.nav.showcase}</Link></li>
            <li><Link href={href(locale, 'services')}>{dict.nav.services}</Link></li>
            <li><Link href={href(locale, 'about')}>{dict.nav.about}</Link></li>
          </ul>
        </nav>
        <div className="site-footer__official">
          <h2 className="site-footer__heading">{dict.footer.official}</h2>
          <a href={OFFICIAL_SITE_URL} className="site-footer__external" dir="ltr">
            iyc.global
            <span className="visually-hidden"> {dict.externalLinkHint}</span>
          </a>
        </div>
      </div>
      <div className="container">
        <p className="site-footer__preview">{dict.footer.preview}</p>
      </div>
    </footer>
  );
}
