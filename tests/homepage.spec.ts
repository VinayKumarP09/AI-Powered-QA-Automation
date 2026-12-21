import { test, expect } from '@playwright/test';

test('Verify Practice Software Testing homepage', async ({ page }) => {

  await page.goto('/');

  await expect(page).toHaveTitle(/Practice Software Testing/i);

});