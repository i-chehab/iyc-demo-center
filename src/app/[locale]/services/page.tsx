import Link from 'next/link';
import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { PageHero } from '@/components/PageHero';
import { getDictionary } from '@/content/dictionary';
import { CATEGORY_IDS } from '@/content/types';
import { getItemsByCategory } from '@/lib/catalogue';
import { href } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import { resolveLocale } from '@/lib/params';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return pageMetadata({ locale, segments: ['services'], title: dict.services.metaTitle, description: dict.services.metaDescription });
}

const ROMAN = ['I', 'II', 'III'];

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const s = dict.services;

  return (
    <>
      <PageHero
        breadcrumbLabel={dict.nav.breadcrumb}
        crumbs={[{ label: dict.nav.home, href: href(locale) }, { label: s.eyebrow }]}
        eyebrow={s.eyebrow}
        title={s.title}
        lead={s.lead}
      >
      <nav className="service-index" aria-label={s.eyebrow}>
        <ol>
          {CATEGORY_IDS.map((id, i) => (
            <li key={id}>
              <a href={`#${id}`}>
                <span aria-hidden="true">{ROMAN[i]}</span> {s.items[id].title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      </PageHero>

      <div className="container page">
      {CATEGORY_IDS.map((id, i) => {
        const svc = s.items[id];
        const related = getItemsByCategory(id);
        return (
          <section key={id} id={id} className="service" aria-labelledby={`${id}-title`}>
            <p className="service__numeral" aria-hidden="true">
              {ROMAN[i]}
            </p>
            <div className="service__body">
              <h2 id={`${id}-title`} className="service__title">
                {svc.title}
              </h2>
              <p className="service__lead">{svc.lead}</p>
              <p>{svc.body}</p>
              <div className="service__columns">
                <div>
                  <h3 className="block-title">{s.includesLabel}</h3>
                  <ul className="feature-points">
                    {svc.includes.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="block-title">{s.suitedLabel}</h3>
                  <p>{svc.suitedTo}</p>
                  <h3 className="block-title">{s.relatedLabel}</h3>
                  <ul className="related">
                    {related.map((item) => (
                      <li key={item.code}>
                        <Link href={href(locale, 'showcase', item.slug)}>
                          <span className="related__code">{item.code}</span> <bdi>{item.name[locale]}</bdi>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="section approach" aria-labelledby="approach-title">
        <h2 id="approach-title" className="section__title">
          {s.approachTitle}
        </h2>
        <ul className="approach__list">
          {s.approach.map((a) => (
            <li key={a.title}>
              <h3 className="approach__title">{a.title}</h3>
              <p>{a.body}</p>
            </li>
          ))}
        </ul>
      </section>

      </div>

      <CtaBand
        titleId="svc-contact"
        eyebrow={dict.nav.contact}
        title={dict.home.closingTitle}
        lead={dict.home.closingLead}
        cta={dict.contactCta}
        externalHint={dict.externalLinkHint}
      />
    </>
  );
}
