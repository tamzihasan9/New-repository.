import { test, expect } from '@playwright/test';

test.describe('Login page controls and validation', () => {
  test('QA-LOGIN-004 — Submit with an empty password', async ({ page }) => {
    // 1. From a fresh login page, enter `standard_user` in Username and leave Password empty; click Login.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByRole('alert')).toHaveText('Epic sadface: Password is required');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
