import Link from 'next/link';
import type { Metadata } from 'next';
import { Arrow } from '@/components/Arrow';
import { HeroOrnament } from '@/components/HeroOrnament';
import { PreviewMedia } from '@/components/PreviewMedia';
import { StatusBadge } from '@/components/StatusBadge';
import { OFFICIAL_SITE_URL } from '@/config/site';
import { getDictionary } from '@/content/dictionary';
import { CATEGORY_IDS, STATUS_IDS } from '@/content/types';
import { getAllItems, getFeaturedItems, getItemsByCategory } from '@/lib/catalogue';
import { href } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import { resolveLocale } from '@/lib/params';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return pageMetadata({ locale, segments: [], title: `${dict.siteName} — ${dict.home.metaTitle}`, description: dict.home.metaDescription, absoluteTitle: true });
}

const ROMAN = ['I', 'II', 'III'];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const featured = getFeaturedItems();
  const total = getAllItems().length;

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">{dict.home.eyebrow}</p>
            <h1 id="hero-title" className="hero__title">
              {dict.home.title}
            </h1>
            <p className="hero__lead">{dict.home.lead}</p>
            <div className="hero__actions">
              <Link href={href(locale, 'showcase')} className="button button--primary">
                {dict.home.primaryCta}
                <Arrow />
              </Link>
              <Link href={href(locale, 'services')} className="button button--secondary">
                {dict.home.secondaryCta}
              </Link>
            </div>
            <p className="hero__note">{dict.home.honesty}</p>
          </div>
          <HeroOrnament />
        </div>
      </section>

      <section className="section disciplines" aria-labelledby="disciplines-title">
        <div className="container">
          <header className="section__header">
            <p className="eyebrow">{dict.home.disciplinesEyebrow}</p>
            <h2 id="disciplines-title" className="section__title">
              {dict.home.disciplinesTitle}
            </h2>
            <p className="section__lead">{dict.home.disciplinesLead}</p>
          </header>
          <ol className="triptych">
            {CATEGORY_IDS.map((id, i) => {
              const count = getItemsByCategory(id).length;
              return (
                <li key={id} className="triptych__item">
                  <p className="triptych__numeral" aria-hidden="true">
                    {ROMAN[i]}
                  </p>
                  <h3 className="triptych__title">{dict.categories[id].label}</h3>
                  <p className="triptych__body">{dict.categories[id].blurb}</p>
                  <p className="triptych__count">{dict.home.disciplineCount(count)}</p>
                  <Link href={`${href(locale, 'showcase')}?category=${id}`} className="text-link">
                    {dict.home.disciplineCta}
                    <span className="visually-hidden">: {dict.categories[id].label}</span>
                    <Arrow />
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section featured" aria-labelledby="featured-title">
        <div className="container">
          <header className="section__header">
            <p className="eyebrow">{dict.home.featuredEyebrow}</p>
            <h2 id="featured-title" className="section__title">
              {dict.home.featuredTitle}
            </h2>
            <p className="section__lead">{dict.home.featuredLead}</p>
          </header>
          <ul className="feature-list">
            {featured.map((item, i) => (
              <li key={item.code} className={`feature ${i % 2 === 1 ? 'feature--reverse' : ''}`}>
                <div className="feature__media">
                  <PreviewMedia item={item} locale={locale} labels={dict.media} />
                </div>
                <div className="feature__copy">
                  <p className="feature__kicker">
                    <span className="feature__code">{item.code}</span>
                    <span>{dict.categories[item.category].label}</span>
                  </p>
                  <h3 className="feature__name">
                    <Link href={href(locale, 'showcase', item.slug)} className="stretched-link">
                      <bdi>{item.name[locale]}</bdi>
                    </Link>
                  </h3>
                  <p className="feature__sector">{item.sector[locale]}</p>
                  <p className="feature__summary">{item.summary[locale]}</p>
                  <div className="feature__meta">
                    <StatusBadge status={item.status} label={dict.statuses[item.status].label} />
                    <span className="entry__cta" aria-hidden="true">
                      {dict.showcase.viewDetails}
                      <Arrow />
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="featured__all">
            <Link href={href(locale, 'showcase')} className="button button--secondary">
              {dict.home.viewAll.replace('{total}', String(total))}
              <Arrow />
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--green status-explainer" aria-labelledby="status-title">
        <div className="container status-explainer__inner">
          <header className="section__header">
            <p className="eyebrow">{dict.home.statusEyebrow}</p>
            <h2 id="status-title" className="section__title">
              {dict.home.statusTitle}
            </h2>
            <p className="section__lead">{dict.home.statusLead}</p>
          </header>
          <dl className="status-list">
            {STATUS_IDS.map((id) => (
              <div key={id} className="status-list__row">
                <dt>
                  <StatusBadge status={id} label={dict.statuses[id].label} />
                </dt>
                <dd>{dict.statuses[id].description}</dd>
              </div>
            ))}
            <div className="status-list__row">
              <dt>
                <span className="status status--media">
                  <span className="status__dot" aria-hidden="true" />
                  {dict.media.unavailable}
                </span>
              </dt>
              <dd>{dict.media.pending}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section closing" aria-labelledby="closing-title">
        <div className="container closing__inner">
          <h2 id="closing-title" className="closing__title">
            {dict.home.closingTitle}
          </h2>
          <p className="closing__lead">{dict.home.closingLead}</p>
          <a href={OFFICIAL_SITE_URL} className="button button--primary">
            {dict.contactCta}
            <span className="visually-hidden"> {dict.externalLinkHint}</span>
          </a>
        </div>
      </section>
    </>
  );
}
