/**
 * Launch-gate tests using synthetic fixtures only. Hostnames use reserved
 * test/example domains (RFC 2606 / RFC 6761); none are real IYC demo URLs.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveLaunch, validateLaunchUrl } from '../../src/lib/launch.ts';

const HOSTS = ['demo-fixture.example.com', 'preview.fixture.test'];

test('absent URL and no approval resolves to not-released', () => {
  assert.deepEqual(resolveLaunch({ url: null, publicLaunchApproved: false }, HOSTS), { kind: 'not-released' });
});

test('approved https URL on an approved host is available', () => {
  const r = resolveLaunch({ url: 'https://demo-fixture.example.com/start', publicLaunchApproved: true }, HOSTS);
  assert.deepEqual(r, { kind: 'available', url: 'https://demo-fixture.example.com/start' });
});

test('valid URL without explicit approval is never surfaced', () => {
  const r = resolveLaunch({ url: 'https://demo-fixture.example.com/', publicLaunchApproved: false }, HOSTS);
  assert.equal(r.kind, 'not-released');
});

test('approval without a URL is rejected', () => {
  const r = resolveLaunch({ url: null, publicLaunchApproved: true }, HOSTS);
  assert.equal(r.kind, 'invalid');
});

test('approved URL on a host not in the allowlist is rejected', () => {
  const r = resolveLaunch({ url: 'https://other.example.org/', publicLaunchApproved: true }, HOSTS);
  assert.equal(r.kind, 'invalid');
  assert.ok(r.kind === 'invalid' && r.problems.includes('host-not-approved'));
});

test('empty allowlist blocks every launch (production default)', () => {
  const r = resolveLaunch({ url: 'https://demo-fixture.example.com/', publicLaunchApproved: true }, []);
  assert.equal(r.kind, 'invalid');
});

const rejects: Array<[string, string]> = [
  ['http://demo-fixture.example.com/', 'not-https'],
  ['https://user:pass@demo-fixture.example.com/', 'has-credentials'],
  ['https://demo-fixture.example.com:8443/', 'non-default-port'],
  ['https://192.0.2.10/', 'ip-address-host'],
  ['https://[2001:db8::1]/', 'ip-address-host'],
  ['https://localhost/', 'local-or-internal-host'],
  ['https://intranet/', 'local-or-internal-host'],
  ['https://staging.internal/', 'local-or-internal-host'],
  ['https://box.local/', 'local-or-internal-host'],
  ['javascript:alert(1)', 'not-https'],
  ['not a url', 'malformed'],
  ['/relative/path', 'malformed'],
  [' https://demo-fixture.example.com/', 'malformed'],
  ['', 'empty'],
];

for (const [url, problem] of rejects) {
  test(`rejects ${JSON.stringify(url)} with ${problem}`, () => {
    const problems = validateLaunchUrl(url, HOSTS);
    assert.ok(problems.includes(problem as never), `expected ${problem}, got ${problems.join(',')}`);
  });
}

test('host matching is case-insensitive', () => {
  assert.deepEqual(validateLaunchUrl('https://Demo-Fixture.Example.com/', HOSTS), []);
});

test('unapproved but malformed URL is still flagged as invalid', () => {
  const r = resolveLaunch({ url: 'http://demo-fixture.example.com', publicLaunchApproved: false }, HOSTS);
  assert.equal(r.kind, 'invalid');
});
