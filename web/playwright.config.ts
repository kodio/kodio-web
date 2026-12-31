import { defineConfig, devices } from '@playwright/test';

/**
 * Minimalt oppsett for responsiv/visuell testing. Utvid med flere
 * prosjekter (f.eks. Safari/WebKit, Firefox) eller flere viewports etter
 * hvert som behovet dukker opp.
 *
 * Kjør: pnpm test:visual
 * Oppdater referansebilder: pnpm test:visual --update-snapshots
 */
export default defineConfig({
  testDir: './tests/visual',
  fullyParallel: true,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:4321',
    trace: 'on-first-retry',
  },
  expect: {
    // Small tolerance for sub-pixel rendering noise between runs.
    toHaveScreenshot: { maxDiffPixelRatio: 0.02 },
  },
  webServer: {
    command: 'pnpm dev',
    url: 'http://localhost:4321',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
  projects: [
    {
      name: 'mobile',
      use: { ...devices['iPhone 13'] },
    },
    {
      name: 'tablet',
      use: { ...devices['iPad Mini landscape'] },
    },
    {
      name: 'desktop',
      use: { viewport: { width: 1512, height: 900 } },
    },
    {
      name: 'desktop-wide',
      use: { viewport: { width: 1920, height: 1080 } },
    },
  ],
});
