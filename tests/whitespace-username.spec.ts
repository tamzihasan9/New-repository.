import { test, expect } from '@playwright/test';

test.describe('Credential boundary behavior', () => {
  test('QA-LOGIN-011 — Reject a whitespace-only username', async ({ page }) => {
    // 1. From a fresh login page, enter three spaces as Username and `secret_sauce` as Password; click Login.
    await page.goto('https://www.saucedemo.com/');
    const username = page.getByRole('textbox', { name: 'Username' });
    await username.fill('   ');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByRole('alert')).toHaveText('Epic sadface: Username and password do not match any user in this service');
    await expect(username).toHaveValue('   ');
  });
});
