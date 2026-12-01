import type { Page } from '@playwright/test';
import { CATALOGUE } from '../../src/content/catalogue.ts';

export const LOCALES = ['en', 'ar'] as const;
export const SLUGS = CATALOGUE.map((i) => i.slug);

export const STATIC_ROUTES = ['', 'showcase', 'services', 'about'];

export function allRoutes(): string[] {
  const routes: string[] = [];
  for (const l of LOCALES) {
    for (const r of STATIC_ROUTES) routes.push(r ? `/${l}/${r}/` : `/${l}/`);
    for (const s of SLUGS) routes.push(`/${l}/showcase/${s}/`);
  }
  return routes;
}

/**
 * Records every request that leaves the local preview origin. Requests are
 * aborted so tests never touch the network.
 */
export async function trackExternalRequests(page: Page, origin: string): Promise<string[]> {
  const external: string[] = [];
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith(origin) || url.startsWith('data:') || url.startsWith('blob:')) return route.continue();
    external.push(url);
    return route.abort();
  });
  return external;
}

export async function horizontalOverflow(page: Page): Promise<number> {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

/**
 * Brings every lazily loaded image into view and waits until each has loaded
 * and decoded (or failed), so "all images decoded" checks cover the whole page.
 */
export async function loadAllImages(page: Page): Promise<void> {
  await page.evaluate(async () => {
    for (const img of Array.from(document.images)) {
      img.scrollIntoView({ block: 'center' });
      await img.decode().catch(() => undefined);
    }
    window.scrollTo(0, 0);
  });
}
