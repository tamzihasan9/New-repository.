import { test, expect } from '@playwright/test';

test.describe('Authentication outcomes', () => {
  test('QA-LOGIN-007 — Submit valid credentials with Enter', async ({ page }) => {
    // 1. From a fresh login page, enter `standard_user` in Username and `secret_sauce` in Password; focus Password and press Enter.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByLabel('Password').press('Enter');

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });
});
