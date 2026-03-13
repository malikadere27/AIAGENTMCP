const { test, expect } = require('@playwright/test');

test('Example test', async ({ page }) => {
  // Navigate to the application
  await page.goto('https://playwright.dev');

  // Create a locator and check if element is visible
  const getStarted = page.locator('text=Get started');
  await expect(getStarted).toBeVisible();
});

test('Example test with assertions', async ({ page }) => {
  // Navigate to the application
  await page.goto('https://playwright.dev');

  // Check page title
  await expect(page).toHaveTitle(/Playwright/);

  // Click on a link and verify navigation
  await page.click('text=Get started');
  await expect(page).toHaveURL(/.*docs/);
});
