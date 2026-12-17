import { test, expect } from '@playwright/test';

test.describe('Login page controls and validation', () => {
  test('QA-LOGIN-002 — Submit with both fields empty', async ({ page }) => {
    // 1. From a fresh login page, leave Username and Password empty and click Login.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByRole('alert')).toHaveText('Epic sadface: Username is required');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
