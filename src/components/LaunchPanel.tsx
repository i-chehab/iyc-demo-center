import type { CatalogueItem } from '@/content/types';
import type { Dictionary } from '@/content/dictionary';
import { getLaunch } from '@/lib/catalogue';

/**
 * Access panel. Renders a link ONLY when the launch gate resolves to
 * `available` (explicit approval + valid https URL + approved host).
 * Otherwise an honest, non-interactive status is shown — never a dead
 * button, empty href or `#` action.
 */
export function LaunchPanel({ item, dict }: { item: CatalogueItem; dict: Dictionary }) {
  const launch = getLaunch(item);

  if (launch.kind === 'available') {
    return (
      <section className="panel panel--access" aria-labelledby="access-heading" data-launch="available">
        <h2 id="access-heading" className="panel__eyebrow">
          {dict.detail.access}
        </h2>
        <a className="button button--primary" href={launch.url} rel="noopener noreferrer">
          {dict.detail.launchAvailable}
          <span className="visually-hidden"> {dict.externalLinkHint}</span>
        </a>
        <p className="panel__note">{dict.detail.launchExternalNote}</p>
      </section>
    );
  }

  const preparing = item.status === 'in-preparation';
  return (
    <section className="panel panel--access" aria-labelledby="access-heading" data-launch="unavailable">
      <h2 id="access-heading" className="panel__eyebrow">
        {dict.detail.access}
      </h2>
      <p className="panel__state">
        <span className="panel__lock" aria-hidden="true" />
        {preparing ? dict.detail.launchPreparingTitle : dict.detail.launchUnavailableTitle}
      </p>
      <p className="panel__note">{preparing ? dict.detail.launchPreparingBody : dict.detail.launchUnavailableBody}</p>
    </section>
  );
}
