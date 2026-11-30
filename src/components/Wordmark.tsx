import Link from 'next/link';
import type { Locale } from '@/content/types';
import { href } from '@/lib/i18n';

/** Text wordmark only — no official IYC logo has been supplied. */
export function Wordmark({ locale, label, accessibleName }: { locale: Locale; label: string; accessibleName: string }) {
  return (
    <Link href={href(locale)} className="wordmark" aria-label={accessibleName}>
      <span className="wordmark__mark" aria-hidden="true">
        IYC
      </span>
      <span className="wordmark__rule" aria-hidden="true" />
      <span className="wordmark__label" aria-hidden="true">
        {label}
      </span>
    </Link>
  );
}
