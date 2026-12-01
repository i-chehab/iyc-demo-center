import Link from 'next/link';
import type { CatalogueItem, Locale } from '@/content/types';
import { Arrow } from './Arrow';
import { PreviewMedia, type MediaLabels } from './PreviewMedia';
import { StatusBadge } from './StatusBadge';

export interface ProjectCardItem {
  code: CatalogueItem['code'];
  href: string;
  name: string;
  sector: string;
  summary: string;
  category: CatalogueItem['category'];
  status: CatalogueItem['status'];
  preview: CatalogueItem['preview'];
}

/**
 * One catalogue entry as an IYC card: media well, mono kicker, Sora name,
 * summary, status badge and a "view details" affordance. The whole card is a
 * single link (stretched from the name), so it lifts and turns gold-bordered
 * on hover and focus. Project-specific identity stays inside the media and copy.
 */
export function ProjectCard({
  item,
  locale,
  statusLabel,
  viewDetails,
  media,
  className = '',
}: {
  item: ProjectCardItem;
  locale: Locale;
  statusLabel: string;
  viewDetails: string;
  media: MediaLabels;
  className?: string;
}) {
  return (
    <li className={`card project-card ${className}`.trim()} data-code={item.code}>
      <div className="project-card__media entry__media">
        <PreviewMedia item={item} locale={locale} labels={media} size="thumb" />
      </div>
      <p className="project-card__kicker">
        <span className="project-card__code entry__code">{item.code}</span>
        <span className="project-card__sector">{item.sector}</span>
      </p>
      <h3 className="project-card__name entry__name">
        {/* No prefetch: each detail route's RSC payload preloads its full-width hero image. */}
        <Link href={item.href} className="stretched-link" prefetch={false}>
          <bdi>{item.name}</bdi>
        </Link>
      </h3>
      <p className="project-card__summary">{item.summary}</p>
      <div className="project-card__footer">
        <StatusBadge status={item.status} label={statusLabel} />
        <span className="entry__cta" aria-hidden="true">
          {viewDetails}
          <Arrow />
        </span>
      </div>
    </li>
  );
}
