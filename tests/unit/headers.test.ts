import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { INDEXING_APPROVED } from '../../src/config/site.ts';

const headers = readFileSync(new URL('../../public/_headers', import.meta.url), 'utf8');

test('Cloudflare _headers X-Robots-Tag matches INDEXING_APPROVED', () => {
  const noindex = /^\s+X-Robots-Tag:\s*noindex, nofollow\s*$/m.test(headers);
  assert.equal(noindex, !INDEXING_APPROVED);
});
