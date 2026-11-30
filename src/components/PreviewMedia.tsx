import type { CatalogueItem, Locale } from '@/content/types';
import { PreviewArt } from './PreviewArt';

/**
 * Shows the owner-approved image when one is configured, otherwise the
 * original placeholder artwork with a visible "Preview unavailable" label.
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
  labels: { unavailable: string; pending: string };
  size?: 'wide' | 'thumb';
  priority?: boolean;
}) {
  const { preview } = item;
  if (preview.src && preview.approved) {
    return (
      <figure className={`media media--${size}`}>
        {/* Static export: plain <img> with intrinsic size; no image optimisation server. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={preview.src}
          alt={preview.alt[locale]}
          width={preview.width}
          height={preview.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="media__img"
        />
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
