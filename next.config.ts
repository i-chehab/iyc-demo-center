import type { NextConfig } from 'next';

/**
 * Static export only: no server, no middleware, no image optimisation service.
 * Hosting-level access control (password / SSO / IP allowlist) is NOT provided
 * by this build and must be configured separately before any preview is shared.
 */
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
