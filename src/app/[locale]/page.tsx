import Link from 'next/link';
import type { Metadata } from 'next';
import { Arrow } from '@/components/Arrow';
import { CtaBand } from '@/components/CtaBand';
import { HeroOrnament } from '@/components/HeroOrnament';
import { CategoryGlyph } from '@/components/Iso';
import { ProjectCard } from '@/components/ProjectCard';
import { StatusBadge } from '@/components/StatusBadge';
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
  const systems = getItemsByCategory('business-systems');
  const systemsCopy = dict.services.items['business-systems'];

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">{dict.home.eyebrow}</p>
            <h1 id="hero-title" className="hero__title">
              {dict.home.title} <span className="accent">{dict.home.titleAccent}</span>
            </h1>
            <p className="hero__lead">{dict.home.lead}</p>
            <div className="hero__actions">
              <Link href={href(locale, 'showcase')} className="button button--primary button--lg">
                {dict.home.primaryCta}
                <Arrow />
              </Link>
              <Link href={href(locale, 'services')} className="button button--secondary button--lg">
                {dict.home.secondaryCta}
              </Link>
            </div>
            <p className="hero__note">{dict.home.honesty}</p>
          </div>
          <HeroOrnament />
        </div>
      </section>

      <section className="section section--subtle disciplines" aria-labelledby="disciplines-title">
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
                <li key={id} className="card triptych__item">
                  <div className="triptych__head">
                    <p className="triptych__numeral" aria-hidden="true">
                      {ROMAN[i]}
                    </p>
                    <CategoryGlyph kind={id} />
                  </div>
                  <h3 className="triptych__title">{dict.categories[id].label}</h3>
                  <p className="triptych__body">{dict.categories[id].blurb}</p>
                  <p className="triptych__count">{dict.home.disciplineCount(count)}</p>
                  <Link href={`${href(locale, 'showcase')}?category=${id}`} className="text-link stretched-link">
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
          <ul className="entries entries--featured">
            {featured.map((item) => (
              <ProjectCard
                key={item.code}
                item={{
                  code: item.code,
                  href: href(locale, 'showcase', item.slug),
                  name: item.name[locale],
                  sector: item.sector[locale],
                  summary: item.summary[locale],
                  category: item.category,
                  status: item.status,
                  preview: item.preview,
                }}
                locale={locale}
                statusLabel={dict.statuses[item.status].label}
                viewDetails={dict.showcase.viewDetails}
                media={dict.media}
              />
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

      <section className="section section--subtle systems" aria-labelledby="systems-title">
        <div className="container systems__inner">
          <header className="systems__copy">
            <p className="eyebrow">{dict.services.eyebrow}</p>
            <h2 id="systems-title" className="section__title">
              {systemsCopy.title}
            </h2>
            <p className="section__lead">{systemsCopy.lead}</p>
            <ul className="chips">
              {systemsCopy.includes.map((x) => (
                <li key={x} className="chip">
                  {x}
                </li>
              ))}
            </ul>
            <Link href={`${href(locale, 'showcase')}?category=business-systems`} className="text-link">
              {dict.home.disciplineCta}
              <span className="visually-hidden">: {dict.categories['business-systems'].label}</span>
              <Arrow />
            </Link>
          </header>
          <ul className="systems__list">
            {systems.map((item) => (
              <li key={item.code} className="systems__row">
                <span className="systems__code">{item.code}</span>
                <div>
                  <p className="systems__name">
                    <Link href={href(locale, 'showcase', item.slug)} className="systems__link">
                      <bdi>{item.name[locale]}</bdi>
                    </Link>
                  </p>
                  <p className="systems__sector">{item.sector[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section status-explainer" aria-labelledby="status-title">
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

      <CtaBand
        titleId="closing-title"
        eyebrow={dict.nav.contact}
        title={dict.home.closingTitle}
        lead={dict.home.closingLead}
        cta={dict.contactCta}
        externalHint={dict.externalLinkHint}
        grid
      />
    </>
  );
}
