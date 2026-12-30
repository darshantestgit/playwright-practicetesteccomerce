import { test, expect } from '@playwright/test';

test('TC01 Open application', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');
  await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
});

