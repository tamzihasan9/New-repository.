import { test, expect } from '@playwright/test';

test.describe('Authentication outcomes', () => {
  test('QA-LOGIN-008 — Reject an unknown username', async ({ page }) => {
    // 1. From a fresh login page, enter `invalid_user` and `secret_sauce`; click Login.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('invalid_user');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByRole('alert')).toHaveText('Epic sadface: Username and password do not match any user in this service');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
