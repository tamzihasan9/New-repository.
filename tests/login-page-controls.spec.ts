import { test, expect } from '@playwright/test';

test.describe('Login page controls and validation', () => {
  test('QA-LOGIN-001 — Verify login controls and displayed sample credentials', async ({ page }) => {
    // 1. Open https://www.saucedemo.com/ in a fresh browser state.
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    // 2. Inspect the visible login form and the sample-credential area.
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByLabel('Password')).toHaveAttribute('type', 'password');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page.getByText(/standard_user.*locked_out_user.*problem_user.*performance_glitch_user.*error_user.*visual_user/)).toBeVisible();
    await expect(
  page.getByText('secret_sauce')
).toBeVisible();
  });
});
