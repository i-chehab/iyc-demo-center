import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATALOGUE } from '../../src/content/catalogue.ts';
import type { CatalogueItem } from '../../src/content/types.ts';
import { validateCatalogue } from '../../src/lib/catalogue-validation.ts';
import { APPROVED_LAUNCH_HOSTS, INDEXING_APPROVED, SITE_URL } from '../../src/config/site.ts';
import { matchesQuery, normalizeForSearch } from '../../src/lib/search.ts';
import { swapLocaleInPath } from '../../src/lib/i18n.ts';

test('catalogue passes structural validation', () => {
  assert.deepEqual(validateCatalogue(CATALOGUE, { approvedHosts: APPROVED_LAUNCH_HOSTS }), []);
});

test('catalogue contains the authoritative 12 items in order', () => {
  assert.deepEqual(
    CATALOGUE.map((i) => i.code),
    ['D01', 'D02', 'D03', 'D04', 'D05', 'D06', 'D07', 'D08', 'D09', 'P01', 'P02', 'P03'],
  );
  assert.ok(CATALOGUE.filter((i) => i.code.startsWith('P')).every((i) => i.status === 'in-preparation'));
  assert.ok(CATALOGUE.filter((i) => i.code.startsWith('D')).every((i) => i.status === 'demo-edition'));
});

test('release defaults: no launch URLs, no approvals, no images, no indexing', () => {
  for (const item of CATALOGUE) {
    assert.equal(item.launch.url, null, `${item.code} launch.url`);
    assert.equal(item.launch.publicLaunchApproved, false, `${item.code} approval`);
    assert.equal(item.preview.src, null, `${item.code} preview.src`);
    assert.equal(item.preview.approved, false, `${item.code} preview.approved`);
  }
  assert.equal(APPROVED_LAUNCH_HOSTS.length, 0);
  assert.equal(INDEXING_APPROVED, false);
});

test('SITE_URL is unset unless a valid https origin is configured', () => {
  if (SITE_URL !== null) assert.match(SITE_URL, /^https:\/\//);
});

test('public copy does not mention confidential internal names', () => {
  const text = JSON.stringify(CATALOGUE).toLowerCase();
  for (const word of ['orbit', 'amalo']) assert.ok(!text.includes(word), `found "${word}"`);
});

const base = CATALOGUE[0] as CatalogueItem;
const fixture = (patch: Partial<CatalogueItem>): CatalogueItem => ({ ...base, ...patch });

test('validator rejects duplicate slugs and bad slugs', () => {
  const errs = validateCatalogue([base, fixture({ code: 'D99' }), fixture({ code: 'D98', slug: 'Bad Slug' })], { approvedHosts: [] });
  assert.ok(errs.some((e) => e.includes('duplicate slug')));
  assert.ok(errs.some((e) => e.includes('slug must be')));
});

test('validator requires bilingual alt text and slug-scoped path when an image is set', () => {
  const errs = validateCatalogue(
    [fixture({ preview: { src: '/media/showcase/other/cover.webp', width: 1600, height: 1000, alt: { en: 'x', ar: '' }, approved: true } })],
    { approvedHosts: [], fileExists: () => false },
  );
  assert.ok(errs.some((e) => e.includes('folder must be the item slug')));
  assert.ok(errs.some((e) => e.includes('alt')));
  assert.ok(errs.some((e) => e.includes('file not found')));
});

test('validator rejects an approved launch with an unapproved host (synthetic fixture)', () => {
  const errs = validateCatalogue(
    [fixture({ launch: { url: 'https://demo-fixture.example.com/', publicLaunchApproved: true } })],
    { approvedHosts: [] },
  );
  assert.ok(errs.some((e) => e.includes('host-not-approved')));
});

test('validator accepts an approved launch on an approved host (synthetic fixture)', () => {
  const errs = validateCatalogue(
    [fixture({ launch: { url: 'https://demo-fixture.example.com/', publicLaunchApproved: true } })],
    { approvedHosts: ['demo-fixture.example.com'] },
  );
  assert.deepEqual(errs, []);
});

test('in-preparation items cannot be approved for launch', () => {
  const p = CATALOGUE.find((i) => i.status === 'in-preparation') as CatalogueItem;
  const errs = validateCatalogue(
    [{ ...p, launch: { url: 'https://demo-fixture.example.com/', publicLaunchApproved: true } }],
    { approvedHosts: ['demo-fixture.example.com'] },
  );
  assert.ok(errs.some((e) => e.includes('in preparation')));
});

test('search normalisation handles Arabic variants and Latin accents', () => {
  assert.equal(normalizeForSearch('أَثاث'), normalizeForSearch('اثاث'));
  assert.ok(matchesQuery('Café concept', 'cafe'));
  assert.ok(matchesQuery('مكتبة الخامات', 'الخامات'));
  assert.ok(!matchesQuery('ILVANE perfume', 'watch'));
});

test('locale swap preserves path and query', () => {
  assert.equal(swapLocaleInPath('/en/showcase/ilvane/', 'ar'), '/ar/showcase/ilvane/');
  assert.equal(swapLocaleInPath('/ar/showcase/?category=business-systems', 'en'), '/en/showcase/?category=business-systems');
  assert.equal(swapLocaleInPath('/en', 'ar'), '/ar/');
});
