import type { MetadataRoute } from 'next';
import { INDEXING_APPROVED } from '@/config/site';

export const dynamic = 'force-static';

/**
 * Disallow all crawling until the owner approves indexing.
 * robots.txt is advisory only — it is NOT access control.
 */
export default function robots(): MetadataRoute.Robots {
  if (!INDEXING_APPROVED) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return { rules: [{ userAgent: '*', allow: '/' }] };
}
