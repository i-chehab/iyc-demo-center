import { CATALOGUE } from '../content/catalogue.ts';
import { CATEGORY_IDS, STATUS_IDS, type CatalogueItem, type CategoryId, type StatusId } from '../content/types.ts';
import { APPROVED_LAUNCH_HOSTS } from '../config/site.ts';
import { resolveLaunch, type LaunchResolution } from './launch.ts';

export function getAllItems(): readonly CatalogueItem[] {
  return CATALOGUE;
}

export function getItem(slug: string): CatalogueItem | undefined {
  return CATALOGUE.find((item) => item.slug === slug);
}

export function getItemsByCategory(category: CategoryId): readonly CatalogueItem[] {
  return CATALOGUE.filter((item) => item.category === category);
}

export function getFeaturedItems(): readonly CatalogueItem[] {
  return CATALOGUE.filter((item) => item.featured);
}

export function getNeighbours(slug: string): { prev: CatalogueItem | undefined; next: CatalogueItem | undefined } {
  const i = CATALOGUE.findIndex((item) => item.slug === slug);
  if (i < 0) return { prev: undefined, next: undefined };
  return { prev: CATALOGUE[i - 1], next: CATALOGUE[i + 1] };
}

export function getLaunch(item: CatalogueItem): LaunchResolution {
  return resolveLaunch(item.launch, APPROVED_LAUNCH_HOSTS);
}

/** An image is shown only when a file is configured AND explicitly approved. */
export function hasApprovedPreview(item: CatalogueItem): boolean {
  return item.preview.src !== null && item.preview.approved;
}

export function isCategoryId(v: unknown): v is CategoryId {
  return typeof v === 'string' && (CATEGORY_IDS as readonly string[]).includes(v);
}

export function isStatusId(v: unknown): v is StatusId {
  return typeof v === 'string' && (STATUS_IDS as readonly string[]).includes(v);
}

export { CATEGORY_IDS, STATUS_IDS };
