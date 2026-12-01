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
    test(`showcase (${locale}) loads nine local thumbnails with disclosures and keeps three placeholders`, async ({ page, baseURL }) => {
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

  test('D04 and D06 thumbnails are flagged provisional in the markup', async ({ page }) => {
    await page.goto('/en/showcase/');
    const provisional = await page.$$eval('.entry [data-provisional="true"]', (els) =>
      els.map((e) => e.closest('.entry')?.getAttribute('data-code')),
    );
    expect(provisional).toEqual(['D04', 'D06']);
  });

  test('desktop cards pick the 720w file; a 3x phone picks 1440w', async ({ browser, baseURL }) => {
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, baseURL });
    const dp = await desktop.newPage();
    await dp.goto('/en/');
    await loadAllImages(dp);
    const desktopSrcs = await dp.$$eval('.entries--featured img.media__img', (imgs) => imgs.map((i) => (i as HTMLImageElement).currentSrc));
    expect(desktopSrcs.length).toBe(3);
    for (const s of desktopSrcs) expect(s).toMatch(/thumbnail-720w\.webp$/);
    await desktop.close();

    const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, baseURL });
    const pp = await phone.newPage();
    await pp.goto('/ar/');
    await loadAllImages(pp);
    const phoneSrcs = await pp.$$eval('.entries--featured img.media__img', (imgs) => imgs.map((i) => (i as HTMLImageElement).currentSrc));
    for (const s of phoneSrcs) expect(s).toMatch(/thumbnail-1440w\.webp$/);
    await phone.close();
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
    await expect(page.locator('.entry')).toHaveCount(3);
    await expect(page.locator('.entry [data-preview="image"]')).toHaveCount(3);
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
