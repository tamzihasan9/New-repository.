import { test, expect } from '@playwright/test';

test.describe('Credential boundary behavior', () => {
  test('QA-LOGIN-012 — Check username case sensitivity', async ({ page }) => {
    // 1. From a fresh login page, enter `STANDARD_USER` and `secret_sauce`; click Login.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('STANDARD_USER');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByRole('alert')).toHaveText('Epic sadface: Username and password do not match any user in this service');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
