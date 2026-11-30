import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { StatusBadge } from '@/components/StatusBadge';
import { OFFICIAL_SITE_URL } from '@/config/site';
import { getDictionary } from '@/content/dictionary';
import { STATUS_IDS } from '@/content/types';
import { href } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import { resolveLocale } from '@/lib/params';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return pageMetadata({ locale, segments: ['about'], title: dict.about.metaTitle, description: dict.about.metaDescription });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const a = dict.about;

  return (
    <div className="container page">
      <Breadcrumbs label={dict.nav.breadcrumb} items={[{ label: dict.nav.home, href: href(locale) }, { label: a.eyebrow }]} />
      <header className="page__header">
        <p className="eyebrow">{a.eyebrow}</p>
        <h1 className="page__title">{a.title}</h1>
        <p className="page__lead">{a.lead}</p>
      </header>

      <div className="about">
        <section className="prose-block" aria-labelledby="what-h">
          <h2 id="what-h" className="block-title">
            {a.whatTitle}
          </h2>
          {a.whatBody.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section className="prose-block" aria-labelledby="reading-h">
          <h2 id="reading-h" className="block-title">
            {a.readingTitle}
          </h2>
          <dl className="status-list status-list--plain">
            {STATUS_IDS.map((id) => (
              <div key={id} className="status-list__row">
                <dt>
                  <StatusBadge status={id} label={dict.statuses[id].label} />
                </dt>
                <dd>{dict.statuses[id].description}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section id="contact" className="contact-band" aria-labelledby="contact-h">
        <h2 id="contact-h" className="contact-band__title">
          {a.contactTitle}
        </h2>
        <p>{a.contactBody}</p>
        <a href={OFFICIAL_SITE_URL} className="button button--primary">
          {a.contactCta}
          <span className="visually-hidden"> {dict.externalLinkHint}</span>
        </a>
        <p className="contact-band__note">{a.contactNote}</p>
      </section>
    </div>
  );
}
