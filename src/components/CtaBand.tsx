import type { ReactNode } from 'react';
import { Arrow } from './Arrow';
import { IsoGrid } from './Iso';
import { OFFICIAL_SITE_URL } from '@/config/site';

/**
 * Closing call to action (corporate CTABlock): eyebrow, H2, lead on one side,
 * the single gold pill on the other. The only link inside points at the
 * official IYC website; this build takes no enquiries itself.
 */
export function CtaBand({
  id,
  titleId,
  eyebrow,
  title,
  lead,
  cta,
  externalHint,
  note,
  grid = false,
}: {
  id?: string;
  titleId: string;
  eyebrow?: string;
  title: string;
  lead: ReactNode;
  cta: string;
  externalHint: string;
  note?: string;
  grid?: boolean;
}) {
  return (
    <section id={id} className="cta-band" aria-labelledby={titleId}>
      {grid && <IsoGrid id={`iso-grid-${titleId}`} />}
      <div className="container">
        <div className="cta-band__panel">
          <div className="cta-band__copy">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 id={titleId} className="cta-band__title">
              {title}
            </h2>
            <p className="cta-band__lead">{lead}</p>
            {note && <p className="cta-band__note">{note}</p>}
          </div>
          <div className="cta-band__action">
            <a href={OFFICIAL_SITE_URL} className="button button--primary button--lg" rel="noopener">
              {cta}
              <Arrow />
              <span className="visually-hidden"> {externalHint}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
