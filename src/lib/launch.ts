/**
 * Launch-link gate. Pure functions with no runtime imports so they can be
 * exercised by `node --test` directly and reused by the build-time validator.
 *
 * A demo is only launchable when ALL of these hold:
 *  1. the catalogue item sets `publicLaunchApproved: true`;
 *  2. the item has an explicit `url` (never inferred from the project name);
 *  3. the URL is a well-formed absolute https URL with no credentials,
 *     no non-default port and a public-looking hostname;
 *  4. the hostname is listed in the site-wide APPROVED_LAUNCH_HOSTS.
 */

export interface LaunchConfig {
  /** Absolute https URL of the approved demo, or null. Default: null. */
  readonly url: string | null;
  /** Explicit owner approval for public launch. Default: false. */
  readonly publicLaunchApproved: boolean;
  /** Free-text pointer to the owner approval record (who/when). */
  readonly approvalReference?: string;
}

export type LaunchUrlProblem =
  | 'empty'
  | 'malformed'
  | 'not-https'
  | 'has-credentials'
  | 'non-default-port'
  | 'ip-address-host'
  | 'local-or-internal-host'
  | 'host-not-approved'
  | 'too-long';

export type LaunchResolution =
  | { readonly kind: 'available'; readonly url: string }
  | { readonly kind: 'not-released' }
  | { readonly kind: 'invalid'; readonly problems: readonly LaunchUrlProblem[] };

const INTERNAL_SUFFIXES = ['.local', '.localhost', '.internal', '.lan', '.home.arpa', '.intranet', '.corp'];

export function validateLaunchUrl(
  raw: string | null | undefined,
  approvedHosts: readonly string[],
): readonly LaunchUrlProblem[] {
  if (raw == null || raw.trim() === '') return ['empty'];
  if (raw.length > 2048) return ['too-long'];
  if (raw !== raw.trim()) return ['malformed'];

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return ['malformed'];
  }

  const problems: LaunchUrlProblem[] = [];
  if (url.protocol !== 'https:') problems.push('not-https');
  if (url.username || url.password) problems.push('has-credentials');
  if (url.port !== '') problems.push('non-default-port');

  const host = url.hostname.toLowerCase();
  if (isIpLiteral(host)) problems.push('ip-address-host');
  else if (
    host === 'localhost' ||
    !host.includes('.') ||
    INTERNAL_SUFFIXES.some((suffix) => host.endsWith(suffix))
  ) {
    problems.push('local-or-internal-host');
  }

  const allowed = approvedHosts.map((h) => h.toLowerCase());
  if (!allowed.includes(host)) problems.push('host-not-approved');

  return problems;
}

export function resolveLaunch(
  launch: LaunchConfig,
  approvedHosts: readonly string[],
): LaunchResolution {
  if (!launch.publicLaunchApproved) {
    // An unapproved URL is never surfaced, but a malformed one is still an error
    // worth catching at build time.
    if (launch.url != null) {
      const problems = validateLaunchUrl(launch.url, approvedHosts).filter(
        (p) => p !== 'host-not-approved',
      );
      if (problems.length > 0) return { kind: 'invalid', problems };
    }
    return { kind: 'not-released' };
  }
  const problems = validateLaunchUrl(launch.url, approvedHosts);
  if (problems.length > 0) return { kind: 'invalid', problems };
  return { kind: 'available', url: launch.url as string };
}

function isIpLiteral(host: string): boolean {
  if (host.startsWith('[') || host.includes(':')) return true; // IPv6
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || /^\d+$/.test(host) || /^0x[0-9a-f]+$/i.test(host);
}
