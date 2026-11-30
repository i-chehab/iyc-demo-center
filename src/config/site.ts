/**
 * Site-wide release configuration. Everything here defaults to the most
 * restrictive setting. Changing any value is an owner decision.
 */

/** The only external destination this hub links to (verified official IYC site). */
export const OFFICIAL_SITE_URL = 'https://iyc.global/' as const;

/**
 * Canonical origin for the hub, e.g. 'https://demos.iyc.global'.
 * `null` until the owner confirms the real hostname. While null, no canonical
 * or hreflang tags are emitted. Read from NEXT_PUBLIC_SITE_URL at build time;
 * a non-https value is rejected.
 */
export const SITE_URL: string | null = parseSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

/**
 * Search-engine indexing. Must stay `false` until the owner approves public
 * indexing. Controls the robots meta tag on every page and /robots.txt.
 * NOTE: noindex is a request to crawlers, not access control.
 */
export const INDEXING_APPROVED = false as const;

/**
 * Hostnames that the owner has authorised as launch targets for live demos.
 * A catalogue launch URL is only rendered as a link if its hostname is listed
 * here AND the item itself has `publicLaunchApproved: true`.
 * Empty by default: no demo can be launched from this hub.
 */
export const APPROVED_LAUNCH_HOSTS: readonly string[] = [];

function parseSiteUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    return url.origin;
  } catch {
    return null;
  }
}
