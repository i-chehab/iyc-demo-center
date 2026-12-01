import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Arrow } from '@/components/Arrow';
import { PageHero } from '@/components/PageHero';
import { LaunchPanel } from '@/components/LaunchPanel';
import { PreviewMedia } from '@/components/PreviewMedia';
import { StatusBadge } from '@/components/StatusBadge';
import { getDictionary } from '@/content/dictionary';
import { LOCALES } from '@/content/types';
import { getAllItems, getItem, getNeighbours } from '@/lib/catalogue';
import { href } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import { resolveLocale } from '@/lib/params';

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => getAllItems().map((item) => ({ locale, slug: item.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) notFound();
  return pageMetadata({
    locale,
    segments: ['showcase', item.slug],
    title: `${item.name[locale]} · ${item.sector[locale]}`,
    description: item.summary[locale],
  });
}

export default async function ProjectPage({ params }: { params: Params }) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) notFound();
  const dict = getDictionary(locale);
  const { prev, next } = getNeighbours(item.slug);
  const planned = item.status === 'in-preparation';
  const category = dict.categories[item.category];

  return (
    <article className="project" data-code={item.code}>
      <PageHero
        breadcrumbLabel={dict.nav.breadcrumb}
        crumbs={[
          { label: dict.nav.home, href: href(locale) },
          { label: dict.nav.showcase, href: href(locale, 'showcase') },
          { label: item.name[locale] },
        ]}
        eyebrow={
          <>
            <span className="project__code">{item.code}</span>
            <span aria-hidden="true"> · </span>
            <Link href={`${href(locale, 'showcase')}?category=${item.category}`} className="eyebrow__link">
              {category.label}
            </Link>
          </>
        }
        title={<bdi>{item.name[locale]}</bdi>}
        lead={item.summary[locale]}
      >
        <dl className="project__facts">
          <div>
            <dt>{dict.detail.code}</dt>
            <dd>{item.code}</dd>
          </div>
          <div>
            <dt>{dict.detail.sector}</dt>
            <dd>{item.sector[locale]}</dd>
          </div>
          <div>
            <dt>{dict.detail.category}</dt>
            <dd>{category.label}</dd>
          </div>
          <div>
            <dt>{dict.detail.status}</dt>
            <dd>
              <StatusBadge status={item.status} label={dict.statuses[item.status].label} />
            </dd>
          </div>
        </dl>
      </PageHero>

      <div className="container project__body">
        <div className="project__media">
          <PreviewMedia item={item} locale={locale} labels={dict.media} priority />
        </div>

      <div className="project__layout">
        <div className="project__main">
          <section className="prose-block" aria-labelledby="context-h">
            <h2 id="context-h" className="block-title">
              {dict.detail.context}
            </h2>
            <p>{item.context[locale]}</p>
          </section>

          <section className="prose-block" aria-labelledby="features-h">
            <h2 id="features-h" className="block-title">
              {planned ? dict.detail.plannedScope : dict.detail.features}
            </h2>
            <ul className="feature-points">
              {item.features[locale].map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>

          <section className="prose-block" aria-labelledby="journey-h">
            <h2 id="journey-h" className="block-title">
              {dict.detail.journey}
            </h2>
            {item.journey[locale].length > 0 ? (
              <ol className="journey">
                {item.journey[locale].map((step, i) => (
                  <li key={step} className="journey__step">
                    <span className="journey__index" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="muted">{dict.detail.journeyPending}</p>
            )}
          </section>

          <section className="prose-block prose-block--caveats" aria-labelledby="caveats-h">
            <h2 id="caveats-h" className="block-title">
              {dict.detail.limitations}
            </h2>
            <ul className="caveats">
              {item.caveats[locale].map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="project__aside">
          <LaunchPanel item={item} dict={dict} />
          <section className="panel" aria-labelledby="service-h">
            <h2 id="service-h" className="panel__eyebrow">
              {dict.detail.service}
            </h2>
            <p className="panel__title">{dict.services.items[item.category].title}</p>
            <p className="panel__note">{dict.services.items[item.category].lead}</p>
            <Link href={`${href(locale, 'services')}#${item.category}`} className="text-link">
              {dict.detail.serviceCta}
              <Arrow />
            </Link>
          </section>
          <p className="project__concept">{dict.detail.conceptNote}</p>
        </aside>
      </div>

        {/* Prev/next do not prefetch: each detail route's RSC payload preloads its full-width hero image. */}
        <nav className="pager" aria-label={dict.nav.showcase}>
        {prev ? (
          <Link href={href(locale, 'showcase', prev.slug)} className="pager__link pager__link--prev" rel="prev" prefetch={false}>
            <span className="pager__label">{dict.detail.previous}</span>
            <span className="pager__name">
              <bdi>{prev.name[locale]}</bdi>
            </span>
          </Link>
        ) : (
          <span />
        )}
        <Link href={href(locale, 'showcase')} className="pager__index">
          {dict.detail.backToShowcase}
        </Link>
        {next ? (
          <Link href={href(locale, 'showcase', next.slug)} className="pager__link pager__link--next" rel="next" prefetch={false}>
            <span className="pager__label">{dict.detail.next}</span>
            <span className="pager__name">
              <bdi>{next.name[locale]}</bdi>
            </span>
          </Link>
        ) : (
          <span />
        )}
        </nav>
      </div>
    </article>
  );
}
