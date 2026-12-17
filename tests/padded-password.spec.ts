import { test, expect } from '@playwright/test';

test.describe('Credential boundary behavior', () => {
  test('QA-LOGIN-013 — Check password with leading and trailing spaces', async ({ page }) => {
    // 1. From a fresh login page, enter `standard_user` and ` secret_sauce ` (one leading and one trailing space); click Login.
    await page.goto('https://www.saucedemo.com/');
    const password = page.getByLabel('Password');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await password.fill(' secret_sauce ');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByRole('alert')).toHaveText('Epic sadface: Username and password do not match any user in this service');
    await expect(password).toHaveValue(' secret_sauce ');
  });
});
