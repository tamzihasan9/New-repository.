import { test, expect } from '@playwright/test';

test.describe('Login page controls and validation', () => {
  test('QA-LOGIN-005 — Dismiss a login validation error', async ({ page }) => {
    // 1. From a fresh login page, submit the form with both fields empty.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('alert')).toHaveText('Epic sadface: Username is required');
    await expect(page.getByRole('button', { name: 'Dismiss error' })).toBeVisible();

    // 2. Click Dismiss error.
    await page.getByRole('button', { name: 'Dismiss error' }).click();
    await expect(page.getByRole('alert')).toBeHidden();
    await expect(page.getByRole('button', { name: 'Dismiss error' })).toBeHidden();
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
