import { expect, test } from '@playwright/test';
import { CATALOGUE } from '../../src/content/catalogue.ts';
import { allRoutes, horizontalOverflow, loadAllImages, LOCALES, trackExternalRequests } from './helpers.ts';

const OFFICIAL = 'https://iyc.global/';

test.describe('routes, metadata and assets', () => {
  for (const route of allRoutes()) {
    test(`loads ${route}`, async ({ page, baseURL }) => {
      const external = await trackExternalRequests(page, baseURL!);
      const errors: string[] = [];
      const failed: string[] = [];
      page.on('pageerror', (e) => errors.push(String(e)));
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      page.on('response', (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`));

      const res = await page.goto(route, { waitUntil: 'networkidle' });
      expect(res?.status()).toBe(200);

      const locale = route.split('/')[1];
      await expect(page.locator('html')).toHaveAttribute('lang', locale!);
      await expect(page.locator('html')).toHaveAttribute('dir', locale === 'ar' ? 'rtl' : 'ltr');
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
      await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /nofollow/);
      // No canonical/hreflang without a configured real site URL.
      await expect(page.locator('link[rel="canonical"], link[rel="alternate"][hreflang]')).toHaveCount(0);
      // No embeds.
      await expect(page.locator('iframe, embed, object')).toHaveCount(0);
      // No dead or placeholder links.
      const badLinks = await page.$$eval('a', (as) =>
        as.filter((a) => {
          const h = a.getAttribute('href');
          return h === null || h.trim() === '' || h.trim() === '#' || h.startsWith('javascript:');
        }).length,
      );
      expect(badLinks).toBe(0);
      // Images, if any, decoded (lazy thumbnails are scrolled into view first).
      await loadAllImages(page);
      const brokenImages = await page.$$eval('img', (imgs) => imgs.filter((i) => !i.complete || i.naturalWidth === 0).length);
      expect(brokenImages).toBe(0);

      expect(errors, errors.join('\n')).toEqual([]);
      expect(failed, failed.join('\n')).toEqual([]);
      expect(external, external.join('\n')).toEqual([]);
    });
  }

  test('every internal link resolves and every external link is the official site', async ({ page, request }) => {
    const seen = new Set<string>();
    const external = new Set<string>();
    for (const route of allRoutes()) {
      await page.goto(route);
      const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => (a as HTMLAnchorElement).href));
      for (const h of hrefs) {
        const u = new URL(h);
        if (u.origin !== new URL(page.url()).origin) external.add(u.href);
        else seen.add(u.pathname + u.search);
      }
    }
    expect([...external]).toEqual([OFFICIAL]);
    for (const path of seen) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
    }
    expect(seen.size).toBeGreaterThan(30);
  });

  test('robots.txt disallows everything', async ({ request }) => {
    const res = await request.get('/robots.txt');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toMatch(/User-Agent: \*/i);
    expect(body).toMatch(/Disallow: \/\s*$/m);
  });

  test('unknown routes show the bilingual 404 page', async ({ page }) => {
    for (const path of ['/en/showcase/not-a-project/', '/nope/', '/ar/unknown/']) {
      const res = await page.goto(path);
      expect(res?.status()).toBe(404);
      await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'الصفحة غير موجودة' })).toBeVisible();
      await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
      await page.getByRole('link', { name: 'Showcase' }).click();
      await expect(page).toHaveURL(/\/en\/showcase\/$/);
    }
  });
});

test.describe('root locale behaviour', () => {
  test('defaults to English', async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ locale: 'fr-FR', baseURL });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page).toHaveURL(/\/en\/$/);
    await ctx.close();
  });

  test('honours an Arabic browser preference', async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ locale: 'ar-SA', baseURL });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page).toHaveURL(/\/ar\/$/);
    await ctx.close();
  });

  test('shows a bilingual chooser without JavaScript', async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.getByRole('link', { name: /English/ })).toHaveAttribute('href', '/en/');
    await expect(page.getByRole('link', { name: /العربية/ })).toHaveAttribute('href', '/ar/');
    await ctx.close();
  });

  test('remembers the language chosen with the switcher', async ({ page }) => {
    await page.goto('/en/');
    await page.getByRole('link', { name: 'اقرأ هذه الصفحة بالعربية' }).click();
    await expect(page).toHaveURL(/\/ar\/$/);
    await page.goto('/');
    await expect(page).toHaveURL(/\/ar\/$/);
  });
});

test.describe('showcase search and filters', () => {
  test('filters by category and keeps state in a shareable URL', async ({ page }) => {
    await page.goto('/en/showcase/');
    await expect(page.locator('.entry')).toHaveCount(12);
    await page.getByRole('radio', { name: 'Business Systems' }).check();
    await expect(page).toHaveURL(/category=business-systems/);
    await expect(page.locator('.entry')).toHaveCount(3);
    await expect(page.getByRole('status')).toHaveText('Showing 3 of 12 projects');

    // Shared URL restores the same state on a fresh load.
    await page.goto('/en/showcase/?category=interactive-experiences&status=demo-edition');
    await expect(page.locator('.entry')).toHaveCount(3);
    await expect(page.getByRole('radio', { name: 'Interactive & AI' })).toBeChecked();
  });

  test('search matches content and empty state can be reset', async ({ page }) => {
    await page.goto('/en/showcase/');
    const search = page.getByRole('searchbox', { name: 'Search projects' });
    await search.fill('digital twin');
    await expect(page).toHaveURL(/q=digital\+twin/);
    await expect(page.locator('.entry')).toHaveCount(1);
    await expect(page.locator('.entry h3')).toHaveText('TESSALINE');

    await search.fill('zzzz-no-match');
    await expect(page.getByTestId('empty-state')).toBeVisible();
    await expect(page.getByText('No projects match this selection.')).toBeVisible();
    await page.getByRole('button', { name: 'Clear all filters' }).click();
    await expect(page.locator('.entry')).toHaveCount(12);
    await expect(search).toHaveValue('');
    expect(new URL(page.url()).search).toBe('');
  });

  test('combined filters can produce an empty state', async ({ page }) => {
    await page.goto('/en/showcase/?category=business-systems&status=demo-edition');
    await expect(page.getByTestId('empty-state')).toBeVisible();
  });

  test('Arabic search tolerates hamza variants', async ({ page }) => {
    await page.goto('/ar/showcase/');
    await page.getByRole('searchbox').fill('اثاث');
    await expect(page.locator('.entry')).toHaveCount(1);
    await expect(page.locator('.entry h3')).toHaveText('SAHN');
  });

  test('invalid query values are ignored', async ({ page }) => {
    await page.goto('/en/showcase/?category=nonsense&status=live');
    await expect(page.locator('.entry')).toHaveCount(12);
  });

  test('without JavaScript the full catalogue is readable', async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await ctx.newPage();
    await page.goto('/en/showcase/');
    await expect(page.locator('.entry')).toHaveCount(12);
    await ctx.close();
  });
});

test.describe('language switching', () => {
  test('preserves the detail page', async ({ page }) => {
    await page.goto('/en/showcase/quirell/');
    await page.getByRole('link', { name: 'اقرأ هذه الصفحة بالعربية' }).click();
    await expect(page).toHaveURL(/\/ar\/showcase\/quirell\/$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await page.getByRole('link', { name: 'Read this page in English' }).click();
    await expect(page).toHaveURL(/\/en\/showcase\/quirell\/$/);
  });

  test('preserves showcase filters', async ({ page }) => {
    await page.goto('/en/showcase/');
    await page.getByRole('searchbox').fill('hotel');
    await page.getByRole('radio', { name: 'Websites' }).check();
    await expect(page).toHaveURL(/q=hotel/);
    await page.getByRole('link', { name: 'اقرأ هذه الصفحة بالعربية' }).click();
    await expect(page).toHaveURL(/\/ar\/showcase\/\?q=hotel&category=premium-websites$/);
    await expect(page.getByRole('searchbox')).toHaveValue('hotel');
    await expect(page.locator('.entry')).toHaveCount(1);
  });
});

test.describe('launch gate (production defaults)', () => {
  for (const item of CATALOGUE) {
    test(`${item.code} shows an honest, non-clickable status`, async ({ page }) => {
      await page.goto(`/en/showcase/${item.slug}/`);
      const panel = page.locator('[data-launch]');
      await expect(panel).toHaveAttribute('data-launch', 'unavailable');
      await expect(panel.locator('a, button')).toHaveCount(0);
      await expect(panel).toContainText(item.status === 'in-preparation' ? 'Demo in preparation' : 'Live demo not yet released');
      // Only the owner-instructed D01–D09 thumbnails render; P items keep the placeholder.
      if (item.preview.src && item.preview.approved) {
        await expect(page.locator('.project__media [data-preview="image"] img')).toHaveAttribute('src', item.preview.src);
        await expect(page.locator('.project__media [data-preview="unavailable"]')).toHaveCount(0);
      } else {
        await expect(page.locator('.project__media [data-preview="unavailable"]')).toContainText('Preview unavailable');
      }
    });
  }
});

test.describe('navigation and accessibility basics', () => {
  test('skip link moves focus to main content', async ({ page }) => {
    await page.goto('/en/services/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
    await expect(page.locator('main')).toBeFocused();
  });

  test('keyboard reaches nav, language switch and filters', async ({ page }) => {
    await page.goto('/en/showcase/');
    const focused: string[] = [];
    for (let i = 0; i < 14; i++) {
      await page.keyboard.press('Tab');
      focused.push(await page.evaluate(() => (document.activeElement?.textContent || (document.activeElement as HTMLInputElement)?.type || '').trim().slice(0, 30)));
    }
    expect(focused).toContain('Showcase');
    expect(focused).toContain('العربية');
    expect(focused.some((f) => f === 'search')).toBe(true);
  });

  test('breadcrumbs mark the current page', async ({ page }) => {
    await page.goto('/ar/showcase/sahn/');
    const crumbs = page.getByRole('navigation', { name: 'مسار التنقل' });
    await expect(crumbs.locator('[aria-current="page"]')).toHaveText('SAHN');
    await crumbs.getByRole('link', { name: 'المعرض' }).click();
    await expect(page).toHaveURL(/\/ar\/showcase\/$/);
  });

  test('reduced motion disables transitions and animations', async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', baseURL });
    const page = await ctx.newPage();
    await page.goto('/en/');
    const durations = await page.evaluate(() => {
      const btn = document.querySelector('.button') as HTMLElement;
      const orn = document.querySelector('.orn--draw') as SVGElement;
      return {
        transition: getComputedStyle(btn).transitionDuration,
        animation: getComputedStyle(orn).animationName,
        scroll: getComputedStyle(document.documentElement).scrollBehavior,
      };
    });
    expect(durations.transition.split(',').every((d) => parseFloat(d) <= 0.0001)).toBe(true);
    expect(durations.animation).toBe('none');
    expect(durations.scroll).toBe('auto');
    await ctx.close();
  });

  test('contact links only to the official site, without claiming submission', async ({ page }) => {
    for (const l of LOCALES) {
      await page.goto(`/${l}/about/`);
      await expect(page.locator('form')).toHaveCount(0);
      await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]')).toHaveCount(0);
      await expect(page.locator('#contact a')).toHaveAttribute('href', OFFICIAL);
    }
  });
});

test.describe('mobile layout', () => {
  for (const width of [320, 375, 412]) {
    test(`no horizontal overflow at ${width}px`, async ({ browser, baseURL }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 800 }, baseURL, isMobile: true, hasTouch: true });
      const page = await ctx.newPage();
      const offenders: string[] = [];
      for (const route of allRoutes()) {
        await page.goto(route);
        const overflow = await horizontalOverflow(page);
        if (overflow > 0) offenders.push(`${route} (+${overflow}px)`);
      }
      // Also with the menu open and a filtered state.
      await page.goto('/ar/showcase/?q=xyz');
      if ((await horizontalOverflow(page)) > 0) offenders.push('/ar/showcase/?q=xyz empty state');
      await page.getByRole('button', { name: 'القائمة' }).click();
      if ((await horizontalOverflow(page)) > 0) offenders.push('/ar/ menu open');
      expect(offenders, offenders.join('\n')).toEqual([]);
      await ctx.close();
    });
  }

  test('mobile menu opens, closes with Escape and navigates', async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ viewport: { width: 375, height: 800 }, baseURL, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    await page.goto('/en/');
    const toggle = page.getByRole('button', { name: 'Menu' });
    const nav = page.getByRole('navigation', { name: 'Main' });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(nav.getByRole('link', { name: 'Services' })).toBeHidden();

    await toggle.click();
    const close = page.getByRole('button', { name: 'Close' });
    await expect(close).toHaveAttribute('aria-expanded', 'true');
    await expect(nav.getByRole('link', { name: 'Services' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();

    await toggle.click();
    await nav.getByRole('link', { name: 'Services' }).click();
    await expect(page).toHaveURL(/\/en\/services\/$/);
    await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
    await ctx.close();
  });
});
