import { expect, test } from '@playwright/test';

/**
 * Visuell regresjonstest for /hva-vi-gjor på tvers av skjermstørrelser
 * (se playwright.config.ts for hvilke viewports som testes).
 *
 * Dette er et startpunkt — legg til flere sider/seksjoner etter hvert.
 */
test('hva-vi-gjor ser riktig ut', async ({ page }) => {
  await page.goto('/hva-vi-gjor');
  await expect(page).toHaveScreenshot('hva-vi-gjor-full.png', {
    fullPage: true,
  });
});

test('banner-kortene for caser vises', async ({ page }) => {
  await page.goto('/hva-vi-gjor');
  const bannerLinks = page.locator('a:has(h3)');
  await expect(bannerLinks).toHaveCount(8);
});
