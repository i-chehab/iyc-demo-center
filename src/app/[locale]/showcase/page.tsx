import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ShowcaseExplorer, type ExplorerItem, type ExplorerLabels } from '@/components/ShowcaseExplorer';
import { getDictionary } from '@/content/dictionary';
import { getAllItems } from '@/lib/catalogue';
import { href } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import { resolveLocale } from '@/lib/params';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return pageMetadata({ locale, segments: ['showcase'], title: dict.showcase.metaTitle, description: dict.showcase.metaDescription });
}

export default async function ShowcasePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);

  const items: ExplorerItem[] = getAllItems().map((item) => ({
    code: item.code,
    href: href(locale, 'showcase', item.slug),
    name: item.name[locale],
    sector: item.sector[locale],
    summary: item.summary[locale],
    category: item.category,
    status: item.status,
    preview: item.preview,
    searchText: [
      item.code,
      item.name.en,
      item.name.ar,
      item.sector[locale],
      item.summary[locale],
      dict.categories[item.category].label,
      ...item.features[locale],
      // Keywords from both languages, so a query survives a language switch.
      ...item.keywords.en,
      ...item.keywords.ar,
    ].join(' '),
  }));

  const labels: ExplorerLabels = {
    ...dict.showcase,
    categories: dict.categories,
    statuses: { 'demo-edition': dict.statuses['demo-edition'].label, 'in-preparation': dict.statuses['in-preparation'].label },
    media: dict.media,
  };

  return (
    <div className="container page">
      <Breadcrumbs label={dict.nav.breadcrumb} items={[{ label: dict.nav.home, href: href(locale) }, { label: dict.showcase.eyebrow }]} />
      <header className="page__header">
        <p className="eyebrow">{dict.showcase.eyebrow}</p>
        <h1 className="page__title">{dict.showcase.title}</h1>
        <p className="page__lead">{dict.showcase.lead}</p>
      </header>
      <ShowcaseExplorer locale={locale} items={items} labels={labels} />
    </div>
  );
}
