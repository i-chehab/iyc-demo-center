'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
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

const DESKTOP = '(min-width: 1024px)';

/**
 * Site header and primary navigation. Transparent at the top of the page,
 * hairline glass after 8px of scroll. From 1024px the links, language switch
 * and contact action sit inline; below that the same panel becomes a sheet
 * under the header, toggled by a real <button> (aria-expanded / aria-controls).
 * Escape closes it and returns focus to the toggle; the page behind does not
 * scroll and Tab cycles inside the header while it is open. Without JavaScript
 * the footer carries the same links.
 */
export function HeaderNav({
  locale,
  labels,
  brand,
  children,
}: {
  locale: Locale;
  labels: NavLabels;
  brand: ReactNode;
  children?: ReactNode;
}) {
  const pathname = usePathname() ?? '';
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [sheetTop, setSheetTop] = useState<number | null>(null);
  const panelId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu after client-side navigation (state reset during render, per React guidance).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia(DESKTOP);
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    if (!mq.matches) root.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('a[href], button')?.focus();

    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || mq.matches) return;
      const items = [buttonRef.current, ...(panelRef.current?.querySelectorAll<HTMLElement>('a[href], button') ?? [])].filter(
        (el): el is HTMLElement => !!el,
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    mq.addEventListener('change', onChange);
    document.addEventListener('keydown', onKey);
    return () => {
      mq.removeEventListener('change', onChange);
      document.removeEventListener('keydown', onKey);
      root.style.overflow = previousOverflow;
    };
  }, [open]);

  const toggle = () => {
    if (!open) setSheetTop(Math.round(headerRef.current?.getBoundingClientRect().bottom ?? 0));
    setOpen((v) => !v);
  };

  const items = [
    { href: href(locale), label: labels.home, match: (p: string) => p === href(locale) },
    { href: href(locale, 'showcase'), label: labels.showcase, match: (p: string) => p.startsWith(href(locale, 'showcase')) },
    { href: href(locale, 'services'), label: labels.services, match: (p: string) => p.startsWith(href(locale, 'services')) },
    { href: href(locale, 'about'), label: labels.about, match: (p: string) => p.startsWith(href(locale, 'about')) },
  ];
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const panelStyle = sheetTop !== null ? ({ '--sheet-top': `${sheetTop}px` } as CSSProperties) : undefined;

  return (
    <header ref={headerRef} className="site-header" data-scrolled={scrolled ? 'true' : 'false'} data-open={open ? 'true' : 'false'}>
      <div className="site-header__bar">
        {brand}
        <nav className="site-nav" aria-label={labels.label} data-open={open ? 'true' : 'false'}>
          <button
            ref={buttonRef}
            type="button"
            className="site-nav__toggle"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={toggle}
          >
            <span className="site-nav__burger" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="visually-hidden">{open ? labels.close : labels.menu}</span>
          </button>
          <div id={panelId} ref={panelRef} className="site-nav__panel" style={panelStyle}>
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
            <div className="site-nav__extras">{children}</div>
          </div>
        </nav>
      </div>
    </header>
  );
}
