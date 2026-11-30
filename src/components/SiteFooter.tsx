import Link from 'next/link';
import type { Locale } from '@/content/types';
import type { Dictionary } from '@/content/dictionary';
import { OFFICIAL_SITE_URL } from '@/config/site';
import { CATEGORY_IDS } from '@/content/types';
import { href } from '@/lib/i18n';

/** IYC's locked positioning line (corporate DESIGN_SYSTEM §1). Latin by design, in both locales. */
const POSITIONING = 'AI • FULL CUSTOM • SCALABLE SYSTEMS';

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/iyc-logo-white.webp" width={600} height={218} alt="IYC — Innovate Your Code" className="site-footer__logo" decoding="async" />
          <p className="site-footer__positioning" dir="ltr" lang="en">
            {POSITIONING}
          </p>
          <p className="site-footer__statement">{dict.footer.statement}</p>
          <p className="site-footer__fine">{dict.footer.disclaimer}</p>
        </div>
        <nav className="site-footer__col" aria-labelledby="footer-explore">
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
        <nav className="site-footer__col" aria-labelledby="footer-showcase">
          <h2 id="footer-showcase" className="site-footer__heading">
            {dict.footer.showcase}
          </h2>
          <ul>
            {CATEGORY_IDS.map((id) => (
              <li key={id}>
                <Link href={`${href(locale, 'showcase')}?category=${id}`}>{dict.categories[id].label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-footer__col">
          <h2 className="site-footer__heading">{dict.footer.official}</h2>
          <ul>
            <li>
              <a href={OFFICIAL_SITE_URL} dir="ltr">
                iyc.global
                <span className="visually-hidden"> {dict.externalLinkHint}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="site-footer__meta">
        <div className="container site-footer__meta-inner">
          <p>
            <span dir="ltr">© {new Date().getFullYear()} IYC — Innovate Your Code</span>
          </p>
          <p>{dict.footer.preview}</p>
        </div>
      </div>
    </footer>
  );
}
