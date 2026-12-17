import { test, expect } from '@playwright/test';

test.describe('Authentication outcomes', () => {
  test('QA-LOGIN-006 — Log in with displayed standard credentials using Login', async ({ page }) => {
    // 1. From a fresh login page, enter `standard_user` and `secret_sauce`; click Login.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page).toHaveTitle('Swag Labs');
  });
});
