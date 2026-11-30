import Link from 'next/link';
import type { Locale } from '@/content/types';
import { href } from '@/lib/i18n';

/**
 * Official IYC horizontal lockup (white, no descriptor: the variant the
 * corporate header uses) followed by the Demo Center label. The logo file is
 * served unmodified from /brand; it is never recoloured, stretched or boxed.
 */
export function Wordmark({ locale, label, accessibleName }: { locale: Locale; label: string; accessibleName: string }) {
  return (
    <Link href={href(locale)} className="wordmark" aria-label={accessibleName}>
      {/* Static export: plain <img> with intrinsic size (600x218); no image optimisation server. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/iyc-logo-white.webp" width={600} height={218} alt="" className="wordmark__logo" decoding="async" fetchPriority="high" />
      <span className="wordmark__rule" aria-hidden="true" />
      <span className="wordmark__label" aria-hidden="true">
        {label}
      </span>
    </Link>
  );
}
