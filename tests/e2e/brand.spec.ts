import { expect, test } from '@playwright/test';
import { allRoutes, horizontalOverflow, trackExternalRequests } from './helpers.ts';

/*
 * Brand alignment checks (IYC corporate design system). These assert that the
 * corporate fonts/tokens are really applied, which is exactly what the
 * corporate website itself fails to do (handoff DESIGN_SYSTEM §4.6).
 */

const loadedFonts = (page: import('@playwright/test').Page) =>
  page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, ''));
  });

test.describe('brand typography and tokens', () => {
  test('English: Sora, Inter and JetBrains Mono are applied and loaded from the origin', async ({ page, baseURL }) => {
    const external = await trackExternalRequests(page, baseURL!);
    await page.goto('/en/', { waitUntil: 'networkidle' });
    const styles = await page.evaluate(() => {
      const css = (sel: string) => getComputedStyle(document.querySelector(sel) as Element);
      return {
        h1: css('h1').fontFamily,
        h1Weight: css('h1').fontWeight,
        body: css('body').fontFamily,
        eyebrow: css('.hero .eyebrow').fontFamily,
        eyebrowTracking: css('.hero .eyebrow').letterSpacing,
        eyebrowTransform: css('.hero .eyebrow').textTransform,
        primary: css('.hero .button--primary').backgroundColor,
        primaryRadius: css('.hero .button--primary').borderTopLeftRadius,
        bg: css('body').backgroundColor,
      };
    });
    expect(styles.h1).toMatch(/Sora/);
    expect(styles.h1Weight).toBe('800');
    expect(styles.body).toMatch(/Inter/);
    expect(styles.eyebrow).toMatch(/JetBrains/);
    expect(parseFloat(styles.eyebrowTracking)).toBeCloseTo(12 * 0.18, 1);
    expect(styles.eyebrowTransform).toBe('uppercase');
    expect(styles.primary).toBe('rgb(201, 162, 58)'); // --iyc-gold, flat
    expect(parseFloat(styles.primaryRadius)).toBeGreaterThan(100); // pill
    expect(styles.bg).toBe('rgb(10, 15, 13)'); // --iyc-bg
    const fonts = await loadedFonts(page);
    expect(fonts.some((f) => /Sora/.test(f))).toBe(true);
    expect(fonts.some((f) => /Inter/.test(f))).toBe(true);
    expect(external).toEqual([]);
  });

  test('Arabic: Kufi headings and Naskh body load; no tracking, no uppercase', async ({ page }) => {
    await page.goto('/ar/', { waitUntil: 'networkidle' });
    const styles = await page.evaluate(() => {
      const css = (sel: string) => getComputedStyle(document.querySelector(sel) as Element);
      return {
        eyebrowTracking: css('.hero .eyebrow').letterSpacing,
        eyebrowTransform: css('.hero .eyebrow').textTransform,
        h1Tracking: css('h1').letterSpacing,
        bodyLine: css('.hero__lead').lineHeight,
      };
    });
    expect(styles.eyebrowTracking === 'normal' || parseFloat(styles.eyebrowTracking) === 0).toBe(true);
    expect(styles.eyebrowTransform).toBe('none');
    expect(styles.h1Tracking === 'normal' || parseFloat(styles.h1Tracking) === 0).toBe(true);
    expect(parseFloat(styles.bodyLine)).toBeGreaterThan(28);
    const fonts = await loadedFonts(page);
    expect(fonts.some((f) => /Kufi/.test(f))).toBe(true);
    expect(fonts.some((f) => /Naskh/.test(f))).toBe(true);
  });

  test('English pages do not download the Arabic faces beyond the language switch label', async ({ page }) => {
    const fontRequests: string[] = [];
    page.on('request', (r) => /\.woff2?$/.test(new URL(r.url()).pathname) && fontRequests.push(r.url()));
    await page.goto('/en/showcase/', { waitUntil: 'networkidle' });
    // The "العربية" switch label legitimately uses an Arabic face; the Latin brand faces must be present.
    expect(fontRequests.length).toBeGreaterThanOrEqual(2);
    expect(fontRequests.length).toBeLessThanOrEqual(6);
  });

  test('no retired gold and no gradients on 2D surfaces in the shipped CSS', async ({ page, request }) => {
    await page.goto('/en/');
    const sheets = await page.$$eval('link[rel="stylesheet"]', (ls) => ls.map((l) => (l as HTMLLinkElement).href));
    expect(sheets.length).toBeGreaterThan(0);
    for (const href of sheets) {
      const css = await (await request.get(href)).text();
      expect(css.toLowerCase(), href).not.toContain('#d4af37');
      expect(css, href).not.toMatch(/--iyc-grad-gold\)/); // the gold gradient token is 3D/foil only, never referenced
    }
  });

  test('official logo and favicon are served', async ({ page, request }) => {
    await page.goto('/en/', { waitUntil: 'networkidle' });
    const logo = page.locator('.wordmark__logo');
    await expect(logo).toBeVisible();
    expect(await logo.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
    await expect(page.locator('link[rel~="icon"]').first()).toHaveAttribute('href', /icon|favicon/);
    for (const path of ['/favicon.ico', '/brand/iyc-logo-white.webp']) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
    for (const f of ['Sora', 'Inter', 'JetBrainsMono', 'NotoKufiArabic', 'NotoNaskhArabic']) {
      expect((await request.get(`/licenses/fonts/${f}-OFL.txt`)).status(), f).toBe(200);
    }
  });
});

test.describe('header and navigation behaviour', () => {
  test('header turns to glass after scrolling and keeps the page reachable', async ({ page }) => {
    await page.goto('/en/');
    const header = page.locator('header.site-header');
    await expect(header).toHaveAttribute('data-scrolled', 'false');
    await page.mouse.wheel(0, 400);
    await expect(header).toHaveAttribute('data-scrolled', 'true');
    await expect(header).toBeInViewport();
  });

  test('active page is marked and carries the single gold underline', async ({ page }) => {
    await page.goto('/en/services/');
    const link = page.locator('.site-nav__link[aria-current="page"]');
    await expect(link).toHaveText('Services');
    const after = await link.evaluate((el) => getComputedStyle(el, '::after').backgroundColor);
    expect(after).toBe('rgb(201, 162, 58)');
  });

  test('mobile sheet locks scroll, traps Tab inside the header and exposes the language switch', async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ viewport: { width: 375, height: 700 }, baseURL, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    await page.goto('/en/showcase/');
    await page.getByRole('button', { name: 'Menu' }).click();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('hidden');
    const sheet = page.locator('.site-nav__panel');
    await expect(sheet).toBeVisible();
    await expect(page.getByRole('link', { name: 'اقرأ هذه الصفحة بالعربية' })).toBeVisible();
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab');
      const inside = await page.evaluate(() => !!document.activeElement?.closest('header.site-header'));
      expect(inside, `Tab #${i + 1} left the header`).toBe(true);
    }
    await page.keyboard.press('Escape');
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('');
    await ctx.close();
  });
});

test.describe('responsive layout beyond phones', () => {
  for (const width of [768, 1024, 1440]) {
    test(`no horizontal overflow at ${width}px`, async ({ browser, baseURL }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, baseURL });
      const page = await ctx.newPage();
      const offenders: string[] = [];
      for (const route of allRoutes()) {
        await page.goto(route);
        const overflow = await horizontalOverflow(page);
        if (overflow > 0) offenders.push(`${route} (+${overflow}px)`);
      }
      expect(offenders, offenders.join('\n')).toEqual([]);
      await ctx.close();
    });
  }
});
