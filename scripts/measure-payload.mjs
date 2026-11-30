/**
 * Measures the initial JavaScript each exported route asks the browser to load.
 *
 * Method (reproducible, no network):
 *  - For every out/**\/index.html and out/404.html, collect <script src> tags
 *    (excluding `nomodule` polyfills, which modern browsers skip) plus
 *    <link rel="preload" as="script"> and <link rel="modulepreload">.
 *  - Gzip each referenced file with zlib level 9 and sum per route
 *    (shared chunks are counted in full for every route).
 *  - Inline <script> content (React Server Component payload) is gzipped and
 *    reported separately; it is part of the HTML document, not a JS file.
 *  - Fails (exit 1) if any route exceeds the budget (default 250 KB gzip).
 *
 *   node scripts/measure-payload.mjs [--budget-kb 250] [--json docs/payload.json]
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

const args = process.argv.slice(2);
const arg = (n, d) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 ? args[i + 1] : d;
};
const OUT = 'out';
const BUDGET = Number(arg('budget-kb', 250)) * 1024;
const jsonPath = arg('json', null);

const gz = (buf) => gzipSync(buf, { level: 9 }).length;
const kb = (n) => (n / 1024).toFixed(1);

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name !== '_next') walk(p, acc);
    } else if (name === 'index.html' || (dir === OUT && name === '404.html')) acc.push(p);
  }
  return acc;
}

const cache = new Map();
function fileGzip(src) {
  if (!cache.has(src)) {
    const buf = readFileSync(join(OUT, src.replace(/^\//, '').split('?')[0]));
    cache.set(src, { raw: buf.length, gzip: gz(buf) });
  }
  return cache.get(src);
}

const rows = [];
for (const file of walk(OUT).sort()) {
  const html = readFileSync(file, 'utf8');
  const srcs = new Set();
  for (const m of html.matchAll(/<script\b([^>]*)>/g)) {
    const attrs = m[1];
    if (/\bnomodule\b/i.test(attrs)) continue;
    const src = /\bsrc="([^"]+)"/.exec(attrs)?.[1];
    if (src) srcs.add(src);
  }
  for (const m of html.matchAll(/<link\b([^>]*)>/g)) {
    const attrs = m[1];
    const isScript = /rel="modulepreload"/.test(attrs) || (/rel="preload"/.test(attrs) && /as="script"/.test(attrs));
    const h = /\bhref="([^"]+)"/.exec(attrs)?.[1];
    if (isScript && h) srcs.add(h);
  }
  let raw = 0;
  let gzip = 0;
  for (const s of srcs) {
    if (/^https?:/.test(s)) throw new Error(`External script in ${file}: ${s}`);
    const r = fileGzip(s);
    raw += r.raw;
    gzip += r.gzip;
  }
  const inline = [...html.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('');
  const route = '/' + relative(OUT, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  rows.push({ route, scripts: srcs.size, jsRaw: raw, jsGzip: gzip, inlineGzip: gz(Buffer.from(inline)), htmlGzip: gz(Buffer.from(html)) });
}

const pad = (s, n) => String(s).padEnd(n);
console.log(`${pad('Route', 42)}${pad('files', 7)}${pad('JS raw KB', 11)}${pad('JS gzip KB', 12)}${pad('inline RSC gzip KB', 20)}HTML gzip KB`);
for (const r of rows) {
  console.log(`${pad(r.route, 42)}${pad(r.scripts, 7)}${pad(kb(r.jsRaw), 11)}${pad(kb(r.jsGzip), 12)}${pad(kb(r.inlineGzip), 20)}${kb(r.htmlGzip)}`);
}
const max = rows.reduce((a, b) => (b.jsGzip > a.jsGzip ? b : a));
console.log(`\nLargest initial JS: ${max.route} = ${kb(max.jsGzip)} KB gzip (budget ${kb(BUDGET)} KB). Routes measured: ${rows.length}.`);

if (jsonPath) {
  writeFileSync(jsonPath, JSON.stringify({ method: 'gzip level 9 of locally referenced <script src>/script preloads per exported HTML; nomodule excluded', budgetBytes: BUDGET, rows }, null, 2) + '\n');
}
const over = rows.filter((r) => r.jsGzip > BUDGET);
if (over.length) {
  console.error(`Over budget: ${over.map((r) => r.route).join(', ')}`);
  process.exit(1);
}
