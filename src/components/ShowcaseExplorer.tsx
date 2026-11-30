'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useId, useMemo, useState } from 'react';
import type { CatalogueItem, CategoryId, Locale, StatusId } from '@/content/types';
import { CATEGORY_IDS, STATUS_IDS } from '@/content/types';
import { MAX_QUERY_LENGTH, matchesQuery } from '@/lib/search';
import { Arrow } from './Arrow';
import { PreviewMedia } from './PreviewMedia';
import { StatusBadge } from './StatusBadge';

export interface ExplorerItem {
  code: CatalogueItem['code'];
  href: string;
  name: string;
  sector: string;
  summary: string;
  category: CategoryId;
  status: StatusId;
  searchText: string;
  preview: CatalogueItem['preview'];
}

export interface ExplorerLabels {
  searchLabel: string;
  searchPlaceholder: string;
  categoryLegend: string;
  statusLegend: string;
  all: string;
  allStatuses: string;
  resultAll: string;
  resultSome: string;
  emptyTitle: string;
  emptyBody: string;
  reset: string;
  clearSearch: string;
  viewDetails: string;
  filtersHint: string;
  categories: Record<CategoryId, { label: string; short: string; blurb: string }>;
  statuses: Record<StatusId, string>;
  media: { unavailable: string; pending: string };
}

interface FilterState {
  q: string;
  category: CategoryId | '';
  status: StatusId | '';
}

const EMPTY: FilterState = { q: '', category: '', status: '' };
const ROMAN = ['I', 'II', 'III'];

interface Props {
  locale: Locale;
  items: ExplorerItem[];
  labels: ExplorerLabels;
}

/**
 * Search and filter with shareable URL state (?q=&category=&status=).
 * The static HTML contains the full, unfiltered list (Suspense fallback),
 * so the catalogue stays readable without JavaScript.
 */
export function ShowcaseExplorer(props: Props) {
  return (
    <Suspense fallback={<ExplorerView {...props} state={EMPTY} onChange={undefined} />}>
      <ExplorerWithUrlState {...props} />
    </Suspense>
  );
}

function parseState(params: URLSearchParams | null): FilterState {
  const q = (params?.get('q') ?? '').slice(0, MAX_QUERY_LENGTH);
  const c = params?.get('category') ?? '';
  const s = params?.get('status') ?? '';
  return {
    q,
    category: (CATEGORY_IDS as readonly string[]).includes(c) ? (c as CategoryId) : '',
    status: (STATUS_IDS as readonly string[]).includes(s) ? (s as StatusId) : '',
  };
}

function serialize(state: FilterState): string {
  const p = new URLSearchParams();
  if (state.q.trim()) p.set('q', state.q);
  if (state.category) p.set('category', state.category);
  if (state.status) p.set('status', state.status);
  return p.toString();
}

function ExplorerWithUrlState(props: Props) {
  const params = useSearchParams();
  const urlState = parseState(params);
  const urlKey = serialize(urlState);
  const [state, setState] = useState<FilterState>(urlState);
  const [lastUrlKey, setLastUrlKey] = useState(urlKey);

  // Adopt URL changes that did not originate here (e.g. a link to ?category=…).
  if (urlKey !== lastUrlKey) {
    setLastUrlKey(urlKey);
    if (urlKey !== serialize(state)) setState(urlState);
  }

  const onChange = (next: FilterState) => {
    setState(next);
    const qs = serialize(next);
    // Next.js syncs native history updates with useSearchParams.
    window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
  };

  return <ExplorerView {...props} state={state} onChange={onChange} />;
}

function ExplorerView({
  locale,
  items,
  labels,
  state,
  onChange,
}: Props & { state: FilterState; onChange: ((next: FilterState) => void) | undefined }) {
  const searchId = useId();
  const interactive = onChange !== undefined;
  const results = useMemo(
    () =>
      items.filter(
        (item) =>
          (!state.category || item.category === state.category) &&
          (!state.status || item.status === state.status) &&
          matchesQuery(item.searchText, state.q),
      ),
    [items, state],
  );
  const set = (patch: Partial<FilterState>) => onChange?.({ ...state, ...patch });
  const filtered = state.q.trim() !== '' || state.category !== '' || state.status !== '';
  const count = (results.length === items.length ? labels.resultAll : labels.resultSome)
    .replace('{n}', String(results.length))
    .replace('{total}', String(items.length));

  return (
    <div className="explorer" data-interactive={interactive ? 'true' : 'false'}>
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()} aria-label={labels.searchLabel}>
        <div className="filters__search">
          <label htmlFor={searchId} className="filters__label">
            {labels.searchLabel}
          </label>
          <div className="filters__input-wrap">
            <input
              id={searchId}
              className="filters__input"
              type="search"
              name="q"
              autoComplete="off"
              spellCheck={false}
              maxLength={MAX_QUERY_LENGTH}
              placeholder={labels.searchPlaceholder}
              value={state.q}
              readOnly={!interactive}
              onChange={(e) => set({ q: e.target.value })}
            />
            {state.q && interactive && (
              <button type="button" className="filters__clear" onClick={() => set({ q: '' })}>
                <span aria-hidden="true">×</span>
                <span className="visually-hidden">{labels.clearSearch}</span>
              </button>
            )}
          </div>
        </div>
        <fieldset className="filters__group">
          <legend className="filters__label">{labels.categoryLegend}</legend>
          <div className="pills">
            <Pill name="category" value="" checked={state.category === ''} label={labels.all} disabled={!interactive} onSelect={() => set({ category: '' })} />
            {CATEGORY_IDS.map((id) => (
              <Pill key={id} name="category" value={id} checked={state.category === id} label={labels.categories[id].short} disabled={!interactive} onSelect={() => set({ category: id })} />
            ))}
          </div>
        </fieldset>
        <fieldset className="filters__group">
          <legend className="filters__label">{labels.statusLegend}</legend>
          <div className="pills">
            <Pill name="status" value="" checked={state.status === ''} label={labels.allStatuses} disabled={!interactive} onSelect={() => set({ status: '' })} />
            {STATUS_IDS.map((id) => (
              <Pill key={id} name="status" value={id} checked={state.status === id} label={labels.statuses[id]} disabled={!interactive} onSelect={() => set({ status: id })} />
            ))}
          </div>
        </fieldset>
        {!interactive && <noscript><p className="filters__hint">{labels.filtersHint}</p></noscript>}
      </form>

      <div className="explorer__summary">
        <p className="explorer__count" role="status" aria-live="polite" aria-atomic="true">
          {count}
        </p>
        {filtered && interactive && results.length > 0 && (
          <button type="button" className="text-button" onClick={() => onChange?.(EMPTY)}>
            {labels.reset}
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="empty-state" data-testid="empty-state">
          <p className="empty-state__title">{labels.emptyTitle}</p>
          <p className="empty-state__body">{labels.emptyBody}</p>
          <button type="button" className="button button--secondary" onClick={() => onChange?.(EMPTY)}>
            {labels.reset}
          </button>
        </div>
      ) : (
        CATEGORY_IDS.map((categoryId, index) => {
          const group = results.filter((r) => r.category === categoryId);
          if (group.length === 0) return null;
          const headingId = `chapter-${categoryId}`;
          return (
            <section key={categoryId} className="chapter" aria-labelledby={headingId}>
              <header className="chapter__header">
                <p className="chapter__numeral" aria-hidden="true">
                  {ROMAN[index]}
                </p>
                <div>
                  <h2 id={headingId} className="chapter__title">
                    {labels.categories[categoryId].label}
                  </h2>
                  <p className="chapter__blurb">{labels.categories[categoryId].blurb}</p>
                </div>
              </header>
              <ol className="entries">
                {group.map((item) => (
                  <li key={item.code} className="entry" data-code={item.code}>
                    <span className="entry__code">{item.code}</span>
                    <div className="entry__body">
                      <h3 className="entry__name">
                        <Link href={item.href} className="entry__link stretched-link">
                          <bdi>{item.name}</bdi>
                        </Link>
                      </h3>
                      <p className="entry__sector">{item.sector}</p>
                      <p className="entry__summary">{item.summary}</p>
                      <div className="entry__meta">
                        <StatusBadge status={item.status} label={labels.statuses[item.status]} />
                        <span className="entry__cta" aria-hidden="true">
                          {labels.viewDetails}
                          <Arrow />
                        </span>
                      </div>
                    </div>
                    <div className="entry__media">
                      <PreviewMedia item={item} locale={locale} labels={labels.media} size="thumb" />
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          );
        })
      )}
    </div>
  );
}

function Pill({
  name,
  value,
  checked,
  label,
  disabled,
  onSelect,
}: {
  name: string;
  value: string;
  checked: boolean;
  label: string;
  disabled: boolean;
  onSelect: () => void;
}) {
  return (
    <label className="pill">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={onSelect}
        className="pill__input"
      />
      <span className="pill__label">{label}</span>
    </label>
  );
}
