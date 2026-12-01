/**
 * Structural validation for the catalogue. Pure and dependency-free so it can
 * run in `node --test` and in the pre-build script (scripts/validate-catalogue.ts).
 */
import { MEDIA_DISCLOSURES, type CatalogueItem } from '../content/types.ts';
import { resolveLaunch } from './launch.ts';

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CODE_RE = /^[DP]\d{2}$/;
/** Approved images live under /public/media/showcase/<slug>/ */
const MEDIA_RE = /^\/media\/showcase\/([a-z0-9-]+)\/[a-z0-9][a-z0-9._-]*\.(?:webp|avif|jpg|jpeg|png)$/;

const CATEGORIES = new Set(['premium-websites', 'interactive-experiences', 'business-systems']);
const STATUSES = new Set(['demo-edition', 'in-preparation']);
const DISCLOSURES = new Set<string>(MEDIA_DISCLOSURES);

export interface ValidationOptions {
  readonly approvedHosts: readonly string[];
  /** Returns true if `/public${publicPath}` exists. Omit to skip file checks. */
  readonly fileExists?: (publicPath: string) => boolean;
}

export function validateCatalogue(items: readonly CatalogueItem[], options: ValidationOptions): string[] {
  const errors: string[] = [];
  const seenSlugs = new Set<string>();
  const seenCodes = new Set<string>();

  for (const item of items) {
    const at = `${item.code || '?'} (${item.slug || '?'})`;

    if (!CODE_RE.test(item.code)) errors.push(`${at}: code must look like D01 or P01`);
    if (seenCodes.has(item.code)) errors.push(`${at}: duplicate code`);
    seenCodes.add(item.code);

    if (!SLUG_RE.test(item.slug)) errors.push(`${at}: slug must be lowercase letters, digits and single hyphens`);
    if (seenSlugs.has(item.slug)) errors.push(`${at}: duplicate slug`);
    seenSlugs.add(item.slug);

    if (!CATEGORIES.has(item.category)) errors.push(`${at}: unknown category "${item.category}"`);
    if (!STATUSES.has(item.status)) errors.push(`${at}: unknown status "${item.status}"`);

    for (const field of ['name', 'sector', 'summary', 'context'] as const) {
      for (const locale of ['en', 'ar'] as const) {
        if (!item[field][locale]?.trim()) errors.push(`${at}: ${field}.${locale} is empty`);
      }
    }
    for (const field of ['features', 'journey', 'caveats', 'keywords'] as const) {
      const en = item[field].en;
      const ar = item[field].ar;
      // Keywords are search aids and may differ per language; content lists must match 1:1.
      if (field !== 'keywords' && en.length !== ar.length) {
        errors.push(`${at}: ${field} has ${en.length} EN vs ${ar.length} AR entries`);
      }
      if ([...en, ...ar].some((s) => !s.trim())) errors.push(`${at}: ${field} contains an empty entry`);
    }
    if (item.features.en.length === 0) errors.push(`${at}: at least one feature is required`);
    if (item.caveats.en.length === 0) errors.push(`${at}: at least one caveat is required`);
    if (item.status === 'demo-edition' && item.journey.en.length === 0) {
      errors.push(`${at}: demo editions need a demonstration journey`);
    }

    // Preview media
    const p = item.preview;
    if (p.src !== null) {
      const m = MEDIA_RE.exec(p.src);
      if (!m) errors.push(`${at}: preview.src must match /media/showcase/<slug>/<file>.(webp|avif|jpg|png)`);
      else if (m[1] !== item.slug) errors.push(`${at}: preview.src folder must be the item slug "${item.slug}"`);
      if (!p.alt.en.trim() || !p.alt.ar.trim()) errors.push(`${at}: preview.alt.en and preview.alt.ar are required when src is set`);
      if (!(p.width > 0 && p.height > 0)) errors.push(`${at}: preview width/height must be positive`);
      if (options.fileExists && !options.fileExists(p.src)) errors.push(`${at}: preview file not found at public${p.src}`);
      for (const v of p.variants ?? []) {
        const vm = MEDIA_RE.exec(v.src);
        if (!vm || vm[1] !== item.slug) errors.push(`${at}: preview variant ${v.src} must be under /media/showcase/${item.slug}/`);
        if (!(v.width > 0 && v.width < p.width)) errors.push(`${at}: preview variant ${v.src} must be narrower than the main image`);
        if (options.fileExists && !options.fileExists(v.src)) errors.push(`${at}: preview file not found at public${v.src}`);
      }
      if (!p.disclosure || !DISCLOSURES.has(p.disclosure)) errors.push(`${at}: preview.disclosure is required when src is set`);
      if (p.approved && !p.approvalReference?.trim()) errors.push(`${at}: preview.approvalReference is required when approved`);
    } else if (p.approved) {
      errors.push(`${at}: preview.approved is true but preview.src is null`);
    }

    // Launch gate
    if (item.status === 'in-preparation' && item.launch.publicLaunchApproved) {
      errors.push(`${at}: items in preparation cannot be approved for public launch`);
    }
    const launch = resolveLaunch(item.launch, options.approvedHosts);
    if (launch.kind === 'invalid') {
      errors.push(`${at}: launch configuration rejected (${launch.problems.join(', ')})`);
    }
  }
  return errors;
}
