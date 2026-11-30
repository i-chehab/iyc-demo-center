import { defineConfig, devices } from '@playwright/test';

/**
 * Browser tests run against the static export in `out/` served by
 * scripts/serve-static.mjs (run `npm run build` first).
 * Chromium only — Firefox/WebKit are not installed in this environment.
 * Set PW_CHROMIUM_PATH if your Chromium build differs from the pinned Playwright.
 */
const PORT = Number(process.env.E2E_PORT ?? 4180);
const executablePath = process.env.PW_CHROMIUM_PATH || undefined;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: 'off',
    launchOptions: executablePath ? { executablePath } : {},
  },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 900 } } },
  ],
  webServer: {
    command: `node scripts/serve-static.mjs --port ${PORT}`,
    url: `http://127.0.0.1:${PORT}/en/`,
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
