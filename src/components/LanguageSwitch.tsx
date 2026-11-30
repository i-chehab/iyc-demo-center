'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import type { Locale } from '@/content/types';
import { swapLocaleInPath } from '@/lib/i18n';

export const LOCALE_STORAGE_KEY = 'iyc-demo-center:locale';

interface Props {
  target: Locale;
  label: string;
  ariaLabel: string;
}

/**
 * Links to the same page in the other language, preserving the detail slug and
 * any showcase filter query. A plain <a> (full navigation) is used on purpose:
 * the two locales have different root layouts (<html lang/dir>).
 */
export function LanguageSwitch(props: Props) {
  return (
    <Suspense fallback={<SwitchLink {...props} search="" />}>
      <LanguageSwitchWithParams {...props} />
    </Suspense>
  );
}

function LanguageSwitchWithParams(props: Props) {
  const params = useSearchParams();
  const search = params?.toString() ?? '';
  return <SwitchLink {...props} search={search} />;
}

function SwitchLink({ target, label, ariaLabel, search }: Props & { search: string }) {
  const pathname = usePathname() ?? '/';
  const path = swapLocaleInPath(pathname.endsWith('/') ? pathname : `${pathname}/`, target);
  const destination = search ? `${path}?${search}` : path;
  return (
    <a
      className="lang-switch"
      href={destination}
      hrefLang={target}
      lang={target}
      aria-label={ariaLabel}
      onClick={() => {
        try {
          window.localStorage.setItem(LOCALE_STORAGE_KEY, target);
        } catch {
          /* storage unavailable: preference simply isn't remembered */
        }
      }}
    >
      {label}
    </a>
  );
}
