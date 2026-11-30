/**
 * Captures representative EN/AR desktop/mobile screenshots of the static export.
 * Requires `npm run build` first. Starts its own local server on port 4321.
 *   node scripts/screenshots.mjs
 * Output: docs/screenshots/*.png (viewport, 2x) and *-full.jpg (full page, 1x).
 */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const PORT = 4321;
const BASE = `http://127.0.0.1:${PORT}`;
const OUT = 'docs/screenshots';
mkdirSync(OUT, { recursive: true });

const server = spawn(process.execPath, ['scripts/serve-static.mjs', '--port', String(PORT)], { stdio: 'ignore' });
const waitForServer = async () => {
  for (let i = 0; i < 50; i++) {
    try {
      if ((await fetch(`${BASE}/en/`)).ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error('server did not start');
};

const viewports = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};
const pages = [
  ['home', ''],
  ['showcase', 'showcase/'],
  ['detail', 'showcase/ilvane/'],
];
const fullPage = new Set(['home-en-desktop', 'home-ar-desktop', 'showcase-ar-mobile', 'detail-ar-mobile']);

try {
  await waitForServer();
  const browser = await chromium.launch(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {});
  for (const [device, opts] of Object.entries(viewports)) {
    const ctx = await browser.newContext({ ...opts, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    for (const locale of ['en', 'ar']) {
      for (const [name, path] of pages) {
        const id = `${name}-${locale}-${device}`;
        await page.goto(`${BASE}/${locale}/${path}`, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: `${OUT}/${id}.png` });
      }
    }
    await ctx.close();
  }
  // Full-page captures at 1x to keep the repository small.
  for (const id of fullPage) {
    const [name, locale, device] = id.split('-');
    const ctx = await browser.newContext({ ...viewports[device], deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const path = pages.find(([n]) => n === name)[1];
    await page.goto(`${BASE}/${locale}/${path}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${OUT}/${id}-full.jpg`, fullPage: true, type: 'jpeg', quality: 80 });
    await ctx.close();
  }
  // Mobile menu open and filtered empty state.
  const ctx = await browser.newContext({ ...viewports.mobile, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/ar/showcase/`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'القائمة' }).click();
  await page.screenshot({ path: `${OUT}/menu-ar-mobile.png` });
  await page.goto(`${BASE}/en/showcase/?q=submarine`, { waitUntil: 'networkidle' });
  await page.getByTestId('empty-state').scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${OUT}/empty-state-en-mobile.png` });
  await ctx.close();
  await browser.close();
  console.log(`Screenshots written to ${OUT}/`);
} finally {
  server.kill();
}
