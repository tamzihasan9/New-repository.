import { test, expect } from '@playwright/test';

test.describe('Authentication outcomes', () => {
  test('QA-LOGIN-010 — Reject the displayed locked-out account', async ({ page }) => {
    // 1. From a fresh login page, enter `locked_out_user` and `secret_sauce`; click Login.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('locked_out_user');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByRole('alert')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
