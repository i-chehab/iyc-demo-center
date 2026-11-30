/**
 * Lab measurements of a static export: bytes by resource type (raw and gzip-9
 * for text) and FCP / LCP / CLS, on desktop and mobile profiles, cold cache,
 * no throttling (headless Chromium on localhost: use for before/after
 * comparison, not as field data).
 *
 *   node scripts/measure-web-vitals.mjs [--dir out] [--port 4390] [--label after] [--json file]
 */
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { chromium } from '@playwright/test';

const args = process.argv.slice(2);
const arg = (n, d) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 ? args[i + 1] : d;
};
const DIR = arg('dir', 'out');
const PORT = Number(arg('port', 4390));
const LABEL = arg('label', 'run');
const JSON_OUT = arg('json', null);
const BASE = `http://127.0.0.1:${PORT}`;

const server = spawn(process.execPath, ['scripts/serve-static.mjs', '--port', String(PORT), '--dir', DIR], { stdio: 'ignore' });
for (let i = 0; i < 80; i++) {
  try {
    if ((await fetch(`${BASE}/en/`)).ok) break;
  } catch {
    /* not up yet */
  }
  await new Promise((r) => setTimeout(r, 100));
}

const profiles = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};
const pages = ['/en/', '/ar/', '/en/showcase/', '/en/showcase/ilvane/', '/ar/showcase/ilvane/'];
const kind = (url, type) => {
  const p = new URL(url).pathname;
  if (/\.html?$|\/$/.test(p) || type.includes('text/html')) return 'html';
  if (/\.css$/.test(p)) return 'css';
  if (/\.m?js$/.test(p)) return 'js';
  if (/\.woff2?$/.test(p)) return 'font';
  if (/\.(png|jpe?g|webp|avif|svg|ico)$/.test(p)) return 'image';
  return 'other';
};

const browser = await chromium.launch(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {});
const rows = [];
for (const [name, opts] of Object.entries(profiles)) {
  for (const path of pages) {
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    await page.addInitScript(() => {
      window.__v = { lcp: 0, cls: 0, fcp: 0 };
      new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__v.lcp = e.startTime))).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((l) => l.getEntries().forEach((e) => !e.hadRecentInput && (window.__v.cls += e.value))).observe({ type: 'layout-shift', buffered: true });
      new PerformanceObserver((l) => l.getEntries().forEach((e) => e.name === 'first-contentful-paint' && (window.__v.fcp = e.startTime))).observe({ type: 'paint', buffered: true });
    });
    const sizes = {};
    const pending = [];
    page.on('response', (r) => {
      pending.push(
        r
          .body()
          .then((buf) => {
            const k = kind(r.url(), r.headers()['content-type'] ?? '');
            const s = (sizes[k] ??= { n: 0, raw: 0, gzip: 0 });
            s.n++;
            s.raw += buf.length;
            s.gzip += ['html', 'css', 'js'].includes(k) ? gzipSync(buf, { level: 9 }).length : buf.length;
          })
          .catch(() => {}),
      );
    });
    await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    await Promise.all(pending);
    const v = await page.evaluate(() => window.__v);
    const total = Object.values(sizes).reduce((a, s) => ({ n: a.n + s.n, raw: a.raw + s.raw, gzip: a.gzip + s.gzip }), { n: 0, raw: 0, gzip: 0 });
    rows.push({ profile: name, path, fcp: Math.round(v.fcp), lcp: Math.round(v.lcp), cls: Number(v.cls.toFixed(4)), requests: total.n, transferKB: Number((total.gzip / 1024).toFixed(1)), bytes: sizes });
    await ctx.close();
  }
}
await browser.close();
server.kill();

const kb = (n) => (n / 1024).toFixed(1);
console.log(`\n[${LABEL}] profile  path                      FCP   LCP   CLS    req  transfer(KB, text gzipped)  html/css/js/font/image KB`);
for (const r of rows) {
  const b = (k) => kb(r.bytes[k]?.gzip ?? 0);
  console.log(
    `${r.profile.padEnd(8)} ${r.path.padEnd(28)} ${String(r.fcp).padStart(4)}  ${String(r.lcp).padStart(4)}  ${String(r.cls).padEnd(6)} ${String(r.requests).padStart(3)}  ${String(r.transferKB).padStart(6)}   ${b('html')}/${b('css')}/${b('js')}/${b('font')}/${b('image')}`,
  );
}
if (JSON_OUT) {
  writeFileSync(JSON_OUT, JSON.stringify({ label: LABEL, note: 'headless Chromium, localhost, cold cache, no throttling; text types gzip level 9', rows }, null, 2) + '\n');
}
