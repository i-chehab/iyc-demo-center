import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { CATALOGUE } from '../../src/content/catalogue.ts';

const ROOT = join(import.meta.dirname, '..', '..');
const provenance = JSON.parse(readFileSync(join(ROOT, 'docs', 'MEDIA_PROVENANCE.json'), 'utf8')) as {
  imported: {
    code: string;
    slug: string;
    disclosure: string;
    provisional: boolean;
    depicts_ai_generated_imagery: boolean;
    source: { commit: string; path: string };
    original: { sha256: string };
    files: { path: string; public_url_path: string; bytes: number; sha256: string; width: number; height: number }[];
  }[];
};

const sha256 = (p: string) => createHash('sha256').update(readFileSync(p)).digest('hex');

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

test('every imported media file matches its provenance record byte for byte', () => {
  for (const rec of provenance.imported) {
    assert.match(rec.source.commit, /^[0-9a-f]{40}$/, `${rec.code} source commit`);
    assert.match(rec.original.sha256, /^[0-9a-f]{64}$/, `${rec.code} original hash`);
    for (const f of rec.files) {
      const abs = join(ROOT, f.path);
      assert.equal(statSync(abs).size, f.bytes, f.path);
      assert.equal(sha256(abs), f.sha256, f.path);
      assert.equal(f.width * 10, f.height * 16, `${f.path} is 16:10`);
    }
  }
});

test('public/media holds only files with a provenance record', () => {
  const recorded = new Set(provenance.imported.flatMap((r) => r.files.map((f) => f.path)));
  const onDisk = walk(join(ROOT, 'public', 'media')).map((p) => p.slice(ROOT.length + 1));
  assert.deepEqual(onDisk.filter((p) => !recorded.has(p)), []);
  assert.equal(onDisk.length, recorded.size);
});

test('catalogue images, sizes, disclosures and provisional flags agree with provenance', () => {
  const withImage = CATALOGUE.filter((i) => i.preview.src);
  assert.deepEqual(
    withImage.map((i) => i.code),
    provenance.imported.map((r) => r.code),
  );
  for (const item of withImage) {
    const rec = provenance.imported.find((r) => r.code === item.code)!;
    const p = item.preview;
    const urls = [{ src: p.src!, width: p.width }, ...(p.variants ?? [])];
    for (const u of urls) {
      const f = rec.files.find((x) => x.public_url_path === u.src);
      assert.ok(f, `${item.code} ${u.src} recorded`);
      assert.equal(f.width, u.width, `${u.src} width`);
    }
    assert.equal(rec.files.find((f) => f.public_url_path === p.src)!.height, p.height, `${item.code} height`);
    assert.equal(p.disclosure, rec.disclosure, `${item.code} disclosure`);
    assert.equal(Boolean(p.provisional), rec.provisional, `${item.code} provisional`);
    if (rec.depicts_ai_generated_imagery) assert.equal(p.disclosure, 'ai-editorial', `${item.code} AI imagery disclosed`);
  }
});

test('no thumbnail is provisional; D04 and D06 carry the owner final-approval record', () => {
  assert.deepEqual(
    CATALOGUE.filter((i) => i.preview.provisional).map((i) => i.code),
    [],
  );
  const addendum = readFileSync(join(ROOT, 'docs', 'MEDIA_ADDENDUM_20261201.json'));
  const addendumHash = createHash('sha256').update(addendum).digest('hex');
  for (const code of ['D04', 'D06']) {
    const rec = provenance.imported.find((r) => r.code === code) as unknown as {
      approval: { final_for_internal_preview?: { addendum_sha256: string } };
    };
    assert.equal(rec.approval.final_for_internal_preview?.addendum_sha256, addendumHash, `${code} final approval`);
  }
});

test('every derived variant traces to the verified original of its item', () => {
  for (const rec of provenance.imported) {
    for (const f of rec.files as (typeof rec.files[number] & { original_sha256?: string; byte_identical_to_handoff?: boolean })[]) {
      if (f.byte_identical_to_handoff === false) assert.equal(f.original_sha256, rec.original.sha256, f.path);
    }
    assert.deepEqual(
      rec.files.map((f) => f.width),
      [480, 720, 960, 1200, 1440],
      `${rec.code} widths`,
    );
  }
});

test('the nine concepts state what is simulated, fictional or AI-generated', () => {
  const caveats = (code: string) => CATALOGUE.find((i) => i.code === code)!.caveats.en.join(' ');
  for (const code of ['D01', 'D03', 'D04', 'D05', 'D06']) assert.match(caveats(code), /AI-generated/, code);
  assert.match(caveats('D02'), /not ARC-01/);
  assert.match(caveats('D07'), /simulated/);
  assert.match(caveats('D08'), /local retrieval simulation/);
  assert.match(caveats('D09'), /original digital art/);
  for (const item of CATALOGUE.filter((i) => i.code.startsWith('D'))) {
    assert.match(item.caveats.en.join(' '), /concept|fictional/i, `${item.code} says it is a concept`);
  }
});

test('P01 is locally validated and not public; P02 and P03 are pending discovery', () => {
  const p = (code: string) => CATALOGUE.find((i) => i.code === code)!;
  assert.match(p('P01').summary.en, /validated locally; it is not public/);
  for (const code of ['P02', 'P03']) assert.match(p(code).caveats.en[0]!, /discovery is pending/);
  for (const code of ['P01', 'P02', 'P03']) assert.equal(p(code).status, 'in-preparation');
});

test('catalogue copy and alt text contain no URLs or client claims', () => {
  const text = JSON.stringify(CATALOGUE);
  assert.doesNotMatch(text, /https?:\/\/|www\./i);
  assert.doesNotMatch(text, /\bour client\b|\bfor a client\b|\bcase study\b|\bdelivered for\b/i);
});
