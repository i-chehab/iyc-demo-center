import type { CatalogueItem, Locale, MediaDisclosure } from '@/content/types';
import { PreviewArt } from './PreviewArt';

/** Rendered widths: cards are 3-up from 1024px inside the 1280px container, 2-up from 640px. */
const SIZES = {
  thumb: '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw',
  wide: '(min-width: 1344px) 1280px, 100vw',
} as const;

export interface MediaLabels {
  unavailable: string;
  pending: string;
  disclosures: Record<MediaDisclosure, { title: string; note: string }>;
}

/**
 * Shows the owner-approved image when one is configured, otherwise the
 * original placeholder artwork with a visible "Preview unavailable" label.
 * Approved images always carry a visible caption saying what they show
 * (concept screenshot, AI editorial imagery, simulation, original art).
 */
export function PreviewMedia({
  item,
  locale,
  labels,
  size = 'wide',
  priority = false,
}: {
  item: Pick<CatalogueItem, 'code' | 'category' | 'preview'>;
  locale: Locale;
  labels: MediaLabels;
  size?: 'wide' | 'thumb';
  priority?: boolean;
}) {
  const { preview } = item;
  if (preview.src && preview.approved) {
    const disclosure = labels.disclosures[preview.disclosure ?? 'concept-screenshot'];
    const srcSet = preview.variants?.length
      ? [...preview.variants, { src: preview.src, width: preview.width }]
          .sort((a, b) => a.width - b.width)
          .map((v) => `${v.src} ${v.width}w`)
          .join(', ')
      : undefined;
    return (
      <figure
        className={`media media--${size} media--image`}
        data-preview="image"
        data-disclosure={preview.disclosure}
        data-provisional={preview.provisional ? 'true' : undefined}
      >
        {/* Static export: plain <img> with intrinsic size; no image optimisation server. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={preview.src}
          srcSet={srcSet}
          sizes={srcSet ? SIZES[size] : undefined}
          alt={preview.alt[locale]}
          width={preview.width}
          height={preview.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="media__img"
        />
        <figcaption className="media__caption">
          <span className="media__caption-title">{disclosure.title}</span>
          {size === 'wide' && <span className="media__caption-note">{disclosure.note}</span>}
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className={`media media--${size} media--placeholder`} data-preview="unavailable">
      <PreviewArt code={item.code} category={item.category} />
      <figcaption className="media__caption">
        <span className="media__caption-title">{labels.unavailable}</span>
        {size === 'wide' && <span className="media__caption-note">{labels.pending}</span>}
      </figcaption>
    </figure>
  );
}
