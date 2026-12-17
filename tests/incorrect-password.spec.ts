import { test, expect } from '@playwright/test';

test.describe('Authentication outcomes', () => {
  test('QA-LOGIN-009 — Reject an incorrect password for a displayed username', async ({ page }) => {
    // 1. From a fresh login page, enter `standard_user` and `wrong_password`; click Login.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByLabel('Password').fill('wrong_password');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByRole('alert')).toHaveText('Epic sadface: Username and password do not match any user in this service');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
