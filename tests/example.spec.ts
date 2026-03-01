import { test, expect } from '@playwright/test';

// replace 'https://example.com' with the page you want to test
const URL = 'https://example.com';

test.describe('Homepage tests', () => {
  test('should load and have correct title', async ({ page }) => {
    await page.goto(URL);
    await expect(page).toHaveTitle(/Example Domain/);
  });

  test('has a visible heading', async ({ page }) => {
    await page.goto(URL);
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
  });
});
