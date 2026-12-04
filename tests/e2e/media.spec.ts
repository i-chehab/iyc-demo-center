import { expect, test } from '@playwright/test';
import { CATALOGUE } from '../../src/content/catalogue.ts';
import { loadAllImages, LOCALES, trackExternalRequests } from './helpers.ts';

const WITH_IMAGE = CATALOGUE.filter((i) => i.preview.src && i.preview.approved);
const WITHOUT_IMAGE = CATALOGUE.filter((i) => !(i.preview.src && i.preview.approved));

const CAPTION = {
  en: { 'ai-editorial': 'AI imagery', 'simulated-telemetry': 'simulated telemetry', 'local-retrieval': 'local retrieval simulation', 'original-art': 'original digital art', 'concept-screenshot': 'screenshot' },
  ar: { 'ai-editorial': 'صور بالذكاء الاصطناعي', 'simulated-telemetry': 'بيانات قياس محاكاة', 'local-retrieval': 'محاكاة استرجاع محلي', 'original-art': 'فن رقمي أصلي', 'concept-screenshot': 'لقطة شاشة' },
} as const;

test.describe('catalogue thumbnails', () => {
  for (const locale of LOCALES) {
    test(`showcase (${locale}) loads ${WITH_IMAGE.length} local thumbnails with disclosures and keeps ${WITHOUT_IMAGE.length} placeholders`, async ({ page, baseURL }) => {
      const external = await trackExternalRequests(page, baseURL!);
      await page.goto(`/${locale}/showcase/`, { waitUntil: 'networkidle' });
      await expect(page.locator('.entry [data-preview="image"]')).toHaveCount(WITH_IMAGE.length);
      await expect(page.locator('.entry [data-preview="unavailable"]')).toHaveCount(WITHOUT_IMAGE.length);
      await loadAllImages(page);

      for (const item of WITH_IMAGE) {
        const card = page.locator(`.entry[data-code="${item.code}"]`);
        const img = card.locator('img.media__img');
        await expect(img).toHaveAttribute('alt', item.preview.alt[locale]);
        await expect(img).toHaveAttribute('width', String(item.preview.width));
        await expect(img).toHaveAttribute('height', String(item.preview.height));
        await expect(img).toHaveAttribute('loading', 'lazy');
        const state = await img.evaluate((el: HTMLImageElement) => ({ ok: el.complete && el.naturalWidth > 0, src: el.currentSrc }));
        expect(state.ok, `${item.code} decoded`).toBe(true);
        expect(new URL(state.src).pathname.startsWith(`/media/showcase/${item.slug}/`)).toBe(true);
        await expect(card.locator('.media__caption-title')).toContainText(CAPTION[locale][item.preview.disclosure!]);
        await expect(card.locator('[data-preview="image"]')).toHaveAttribute('data-disclosure', item.preview.disclosure!);
      }
      for (const item of WITHOUT_IMAGE) {
        await expect(page.locator(`.entry[data-code="${item.code}"] img`)).toHaveCount(0);
      }
      expect(external).toEqual([]);
    });
  }

  test('no thumbnail is flagged provisional in the markup', async ({ page }) => {
    await page.goto('/en/showcase/');
    await expect(page.locator('.entry [data-preview="image"]')).toHaveCount(WITH_IMAGE.length);
    await expect(page.locator('[data-provisional]')).toHaveCount(0);
  });

  test('srcset picks 480w at 1x, 960w at 2x and 1200w at 3x for cards; 1440w for the desktop detail image', async ({ browser, baseURL }) => {
    const cases = [
      { name: 'desktop 1x', ctx: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, path: '/en/', want: '480w' },
      { name: 'phone 2x', ctx: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, path: '/en/', want: '960w' },
      { name: 'phone 3x', ctx: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }, path: '/ar/', want: '1200w' },
    ];
    for (const c of cases) {
      const ctx = await browser.newContext({ ...c.ctx, baseURL });
      const page = await ctx.newPage();
      await page.goto(c.path);
      await loadAllImages(page);
      const srcs = await page.$$eval('.entries--featured img.media__img', (imgs) => imgs.map((i) => (i as HTMLImageElement).currentSrc));
      expect(srcs.length, c.name).toBe(WITH_IMAGE.filter((i) => i.featured).length);
      for (const s of srcs) expect(s, c.name).toMatch(new RegExp(`thumbnail-${c.want}\\.webp$`));
      await ctx.close();
    }
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, baseURL });
    const page = await ctx.newPage();
    await page.goto('/en/showcase/ilvane/');
    const hero = page.locator('.project__media img');
    await expect.poll(() => hero.evaluate((el: HTMLImageElement) => el.complete && el.currentSrc)).toMatch(/thumbnail-1440w\.webp$/);
    await ctx.close();
  });

  test('project cards do not prefetch detail routes; card navigation and the detail hero still work', async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, baseURL });
    const page = await ctx.newPage();
    const detailFetches: string[] = [];
    const media: string[] = [];
    page.on('request', (r) => {
      const p = new URL(r.url()).pathname;
      if (/^\/en\/showcase\/[^/]+\/.+\.txt$/.test(p)) detailFetches.push(p);
      if (p.startsWith('/media/showcase/')) media.push(p);
    });
    await page.goto('/en/showcase/', { waitUntil: 'networkidle' });
    await loadAllImages(page);
    await page.waitForLoadState('networkidle');
    expect(detailFetches).toEqual([]);
    expect(media.length).toBe(WITH_IMAGE.length);
    for (const m of media) expect(m).toMatch(/thumbnail-480w\.webp$/);

    await page.locator('.entry[data-code="D04"] .stretched-link').click();
    await expect(page).toHaveURL(/\/en\/showcase\/nerivane\/$/);
    await expect(page.locator('h1')).toContainText('NERIVANE');
    const hero = page.locator('.project__media img');
    await expect(hero).toHaveAttribute('loading', 'eager');
    await expect.poll(() => hero.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    await ctx.close();
  });

  test('detail pager links do not prefetch neighbours; prev/next navigation and the hero still work', async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, baseURL });
    const page = await ctx.newPage();
    const neighbourFetches: string[] = [];
    const media: string[] = [];
    page.on('request', (r) => {
      const p = new URL(r.url()).pathname;
      if (/^\/en\/showcase\/(?!nerivane\/)[^/]+\/.+\.txt$/.test(p)) neighbourFetches.push(p);
      if (p.startsWith('/media/showcase/')) media.push(p);
    });
    await page.goto('/en/showcase/nerivane/', { waitUntil: 'networkidle' });
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    expect(neighbourFetches).toEqual([]);
    expect(media).toEqual(['/media/showcase/nerivane/thumbnail-1440w.webp']);

    await page.locator('.pager__link--next').click();
    await expect(page).toHaveURL(/\/en\/showcase\/sahn\/$/);
    const hero = page.locator('.project__media img');
    await expect(hero).toHaveAttribute('loading', 'eager');
    await expect.poll(() => hero.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    await page.locator('.pager__link--prev').click();
    await expect(page).toHaveURL(/\/en\/showcase\/nerivane\/$/);
    await ctx.close();
  });

  test('detail page shows the 16:10 image eagerly with the long disclosure, mirrored in Arabic', async ({ page }) => {
    for (const locale of LOCALES) {
      await page.goto(`/${locale}/showcase/ilvane/`);
      const figure = page.locator('.project__media [data-preview="image"]');
      const img = figure.locator('img');
      await expect(img).toHaveAttribute('loading', 'eager');
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      const box = (await figure.boundingBox())!;
      expect(Math.abs(box.width / box.height - 1.6)).toBeLessThan(0.02);
      await expect(figure.locator('.media__caption-note')).toContainText(
        locale === 'en' ? 'not an exact product model' : 'ليست نموذجًا مطابقًا للمنتج',
      );
      if (locale === 'ar') {
        const [figBox, capBox] = [box, (await figure.locator('.media__caption').boundingBox())!];
        // Caption sits at the inline start: the right edge in RTL.
        expect(figBox.x + figBox.width - (capBox.x + capBox.width)).toBeLessThan(figBox.width / 2);
        expect(capBox.x - figBox.x).toBeGreaterThan(0);
      }
    }
  });

  test('on phones the overlay keeps the short disclosure; the full statement is in the limitations', async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, baseURL });
    const page = await ctx.newPage();
    await page.goto('/en/showcase/nerivane/');
    const figure = page.locator('.project__media [data-preview="image"]');
    await expect(figure.locator('.media__caption-title')).toBeVisible();
    await expect(figure.locator('.media__caption-title')).toContainText('AI imagery');
    await expect(figure.locator('.media__caption-note')).toBeHidden();
    await expect(page.locator('.caveats')).toContainText('AI-generated concept image');
    await ctx.close();
  });

  test('planned items keep the placeholder on their detail pages', async ({ page }) => {
    for (const item of WITHOUT_IMAGE) {
      await page.goto(`/en/showcase/${item.slug}/`);
      await expect(page.locator('.project__media img')).toHaveCount(0);
      await expect(page.locator('.project__media [data-preview="unavailable"]')).toContainText('Preview unavailable');
    }
  });

  test('filters and search keep thumbnails in sync with the URL state', async ({ page }) => {
    await page.goto('/en/showcase/?category=interactive-experiences');
    const interactive = CATALOGUE.filter((i) => i.category === 'interactive-experiences');
    await expect(page.locator('.entry')).toHaveCount(interactive.length);
    await expect(page.locator('.entry [data-preview="image"]')).toHaveCount(interactive.filter((i) => WITH_IMAGE.includes(i)).length);
    await page.goto('/ar/showcase/?category=business-systems');
    await expect(page.locator('.entry [data-preview="unavailable"]')).toHaveCount(3);
    await expect(page.locator('.entry img')).toHaveCount(0);
    await page.goto('/en/showcase/');
    await page.getByRole('searchbox', { name: 'Search projects' }).fill('watch');
    await expect(page).toHaveURL(/q=watch/);
    await expect(page.locator('.entry')).toHaveCount(1);
    await expect(page.locator('.entry img')).toHaveAttribute('src', '/media/showcase/nerivane/thumbnail-1440w.webp');
  });

  test('images reserve their space: no layout shift on the showcase', async ({ page }) => {
    await page.addInitScript(() => {
      (window as unknown as { __cls: number }).__cls = 0;
      new PerformanceObserver((l) =>
        l.getEntries().forEach((e) => {
          const s = e as unknown as { hadRecentInput: boolean; value: number };
          if (!s.hadRecentInput) (window as unknown as { __cls: number }).__cls += s.value;
        }),
      ).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto('/en/showcase/', { waitUntil: 'networkidle' });
    await loadAllImages(page);
    const cls = await page.evaluate(() => (window as unknown as { __cls: number }).__cls);
    expect(cls).toBeLessThan(0.05);
  });
});
