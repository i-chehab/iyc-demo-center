import type { ReactNode } from 'react';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';

/**
 * Interior hero (corporate pattern): typographic only, hairline below,
 * breadcrumb above a ticked mono eyebrow, one H1 and a lead, in a 960px column.
 */
export function PageHero({
  breadcrumbLabel,
  crumbs,
  eyebrow,
  title,
  lead,
  children,
}: {
  breadcrumbLabel: string;
  crumbs: Crumb[];
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero__inner">
          <Breadcrumbs label={breadcrumbLabel} items={crumbs} />
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="page-hero__title">{title}</h1>
          {lead ? <p className="page-hero__lead">{lead}</p> : null}
          {children}
        </div>
      </div>
    </section>
  );
}
