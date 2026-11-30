/**
 * Minimal static server for previewing the `out/` export locally and in tests.
 * Mirrors typical static-host behaviour: directory -> index.html, missing
 * trailing slash -> 308 redirect, unknown path -> 404.html with status 404.
 * Local preview only; it provides NO access control and must not be used as a
 * production host.
 *
 *   node scripts/serve-static.mjs [--port 4173] [--dir out]
 */
import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const port = Number(opt('port', process.env.PORT ?? 4173));
const root = resolve(opt('dir', 'out'));
const host = opt('host', '127.0.0.1');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
};

function stat(p) {
  try {
    return statSync(p);
  } catch {
    return null;
  }
}

function send(res, status, file) {
  res.writeHead(status, {
    'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
    'X-Robots-Tag': 'noindex, nofollow',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
  });
  createReadStream(file).pipe(res);
}

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400).end('Bad request');
    return;
  }
  const target = normalize(join(root, pathname));
  if (target !== root && !target.startsWith(root + sep)) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  const s = stat(target);
  if (s?.isDirectory()) {
    if (!url.pathname.endsWith('/')) {
      res.writeHead(308, { Location: `${url.pathname}/${url.search}` }).end();
      return;
    }
    const index = join(target, 'index.html');
    if (stat(index)?.isFile()) return send(res, 200, index);
  } else if (s?.isFile()) {
    return send(res, 200, target);
  }
  send(res, 404, join(root, '404.html'));
});

server.listen(port, host, () => {
  console.log(`Serving ${root} at http://${host}:${port}/ (local preview only, no access control)`);
});
