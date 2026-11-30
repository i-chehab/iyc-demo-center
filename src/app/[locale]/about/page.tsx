import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { PageHero } from '@/components/PageHero';
import { StatusBadge } from '@/components/StatusBadge';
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
    <>
      <PageHero
        breadcrumbLabel={dict.nav.breadcrumb}
        crumbs={[{ label: dict.nav.home, href: href(locale) }, { label: a.eyebrow }]}
        eyebrow={a.eyebrow}
        title={a.title}
        lead={a.lead}
      />

      <div className="container page">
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
      </div>

      <CtaBand
        id="contact"
        titleId="contact-h"
        eyebrow={dict.nav.contact}
        title={a.contactTitle}
        lead={a.contactBody}
        cta={a.contactCta}
        externalHint={dict.externalLinkHint}
        note={a.contactNote}
      />
    </>
  );
}
