
import { test, expect } from '@playwright/test';

test('Login Page UI Test', async ({ page }) => {

    await page.goto('http://localhost:5173/login');

    await expect(
        page.getByRole('heading', { name: 'Login' })
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Enter Your Email')
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Enter your password')
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Login' })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'Create Account' })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'Back to Home' })
    ).toBeVisible();

});