'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import type { Locale } from '@/content/types';
import { href } from '@/lib/i18n';

export interface NavLabels {
  label: string;
  home: string;
  showcase: string;
  services: string;
  about: string;
  menu: string;
  close: string;
}

/**
 * Primary navigation. On wide screens the list is always visible; on narrow
 * screens it becomes a disclosure panel toggled by a real <button>
 * (aria-expanded / aria-controls), closable with Escape. Without JavaScript the
 * footer carries the same links.
 */
export function HeaderNav({ locale, labels, children }: { locale: Locale; labels: NavLabels; children?: React.ReactNode }) {
  const pathname = usePathname() ?? '';
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the menu after client-side navigation (state reset during render, per React guidance).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const items = [
    { href: href(locale), label: labels.home, match: (p: string) => p === href(locale) },
    { href: href(locale, 'showcase'), label: labels.showcase, match: (p: string) => p.startsWith(href(locale, 'showcase')) },
    { href: href(locale, 'services'), label: labels.services, match: (p: string) => p.startsWith(href(locale, 'services')) },
    { href: href(locale, 'about'), label: labels.about, match: (p: string) => p.startsWith(href(locale, 'about')) },
  ];
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;

  return (
    <nav className="site-nav" aria-label={labels.label} data-open={open ? 'true' : 'false'}>
      <button
        ref={buttonRef}
        type="button"
        className="site-nav__toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="site-nav__toggle-icon" aria-hidden="true" />
        {open ? labels.close : labels.menu}
      </button>
      <div id={panelId} className="site-nav__panel">
        <ul className="site-nav__list">
          {items.map((item) => {
            const current = item.match(normalized);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="site-nav__link"
                  aria-current={current ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        {children}
      </div>
    </nav>
  );
}
