/**
 * Before/after capture set for the brand-alignment review.
 * Requires `npm run build` first. Starts its own local server.
 *   node scripts/brand-screenshots.mjs --out docs/screenshots/brand-alignment/after [--port 4322]
 * Viewport PNGs (1x) for every representative page in EN/AR on desktop and
 * mobile, plus full-page JPEGs for the home page and one project page.
 */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const args = process.argv.slice(2);
const arg = (n, d) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 ? args[i + 1] : d;
};
const OUT = arg('out', 'docs/screenshots/brand-alignment/after');
const PORT = Number(arg('port', 4322));
const BASE = `http://127.0.0.1:${PORT}`;
mkdirSync(OUT, { recursive: true });

const server = spawn(process.execPath, ['scripts/serve-static.mjs', '--port', String(PORT)], { stdio: 'ignore' });
const waitForServer = async () => {
  for (let i = 0; i < 80; i++) {
    try {
      if ((await fetch(`${BASE}/en/`)).ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error('server did not start');
};

const devices = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true },
};
const pages = [
  ['home', ''],
  ['showcase', 'showcase/'],
  ['detail', 'showcase/ilvane/'],
  ['services', 'services/'],
  ['about', 'about/'],
];
const fullPages = new Set(['home', 'showcase', 'detail']);
/** Extra detail pages (viewport only): provisional media, simulations, original art, a planned item. */
const extraDetails = ['nerivane', 'aelvora', 'tessaline', 'quirell', 'halation', 'store-pos'];
/** Lazy thumbnails must be loaded before a capture, or full-page shots show empty frames. */
const loadImages = (page) =>
  page.evaluate(async () => {
    for (const img of Array.from(document.images)) {
      img.scrollIntoView({ block: 'center' });
      await img.decode().catch(() => undefined);
    }
    window.scrollTo(0, 0);
  });

try {
  await waitForServer();
  const browser = await chromium.launch(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {});
  for (const [device, opts] of Object.entries(devices)) {
    const ctx = await browser.newContext({ ...opts, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    for (const locale of ['en', 'ar']) {
      for (const [name, path] of pages) {
        const id = `${name}-${locale}-${device}`;
        await page.goto(`${BASE}/${locale}/${path}`, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        await loadImages(page);
        await page.screenshot({ path: `${OUT}/${id}.png` });
        if (fullPages.has(name)) {
          // Grow the viewport to the page instead of `fullPage`, so async-decoded images are painted.
          const height = await page.evaluate(() => document.documentElement.scrollHeight);
          await page.setViewportSize({ width: opts.viewport.width, height });
          await loadImages(page);
          await page.waitForTimeout(400);
          await page.screenshot({ path: `${OUT}/${id}-full.jpg`, type: 'jpeg', quality: 72 });
          await page.setViewportSize(opts.viewport);
        }
      }
      for (const slug of extraDetails) {
        await page.goto(`${BASE}/${locale}/showcase/${slug}/`, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        await loadImages(page);
        await page.screenshot({ path: `${OUT}/detail-${slug}-${locale}-${device}.png` });
      }
    }
    if (device === 'mobile') {
      for (const [locale, label] of [['en', 'Menu'], ['ar', 'القائمة']]) {
        await page.goto(`${BASE}/${locale}/`, { waitUntil: 'networkidle' });
        await page.getByRole('button', { name: label }).click();
        await page.waitForTimeout(150);
        await page.screenshot({ path: `${OUT}/menu-${locale}-mobile.png` });
      }
      await page.goto(`${BASE}/en/showcase/?q=submarine`, { waitUntil: 'networkidle' });
      await page.getByTestId('empty-state').scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${OUT}/empty-state-en-mobile.png` });
    }
    await ctx.close();
  }
  const ctx = await browser.newContext({ ...devices.desktop, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/en/does-not-exist/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${OUT}/not-found-bilingual-desktop.png` });
  await page.goto(`${BASE}/`, { waitUntil: 'commit' }).catch(() => {});
  await ctx.close();
  const noJs = await browser.newContext({ ...devices.desktop, javaScriptEnabled: false });
  const chooser = await noJs.newPage();
  await chooser.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await chooser.screenshot({ path: `${OUT}/chooser-desktop.png` });
  await noJs.close();
  await browser.close();
  console.log(`Screenshots written to ${OUT}/`);
} finally {
  server.kill();
}
