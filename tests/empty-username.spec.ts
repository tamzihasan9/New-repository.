import { test, expect } from '@playwright/test';

test.describe('Login page controls and validation', () => {
  test('QA-LOGIN-003 — Submit with an empty username', async ({ page }) => {
    // 1. From a fresh login page, enter `secret_sauce` in Password and leave Username empty; click Login.
    await page.goto('https://www.saucedemo.com/');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByRole('alert')).toHaveText('Epic sadface: Username is required');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
