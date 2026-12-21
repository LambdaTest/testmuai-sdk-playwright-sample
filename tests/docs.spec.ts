import { test, expect } from '@playwright/test';

test.describe('Playwright website', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playwright.dev/');
  });

  test('has the expected title', { tag: '@smoke' }, async ({ page }) => {
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('opens the installation guide', { tag: ['@smoke', '@docs'] }, async ({ page }) => {
    await page.getByRole('link', { name: 'Get started' }).click();

    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  });
});
