import { test, expect } from '@playwright/test';

test('homepage has hero title and link', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#hero-title')).toHaveText('Welcome to Playwright Starter');
  await expect(page.getByRole('link', { name: 'Learn Playwright' })).toBeVisible();
});
