import { test, expect } from '@playwright/test';

test('Register Page UI Test', async ({ page }) => {
    await page.goto('http://localhost:5173/register');

    await expect(
        page.getByRole('heading', { name: 'Create Account' })
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Enter your full name')
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Enter Your Email')
    ).toBeVisible();

    await expect(
        page.getByRole('textbox', { name: 'Enter your password' })
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Re-enter your password')
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Enter your phone number')
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Create Account' })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'Login Here' })
    ).toBeVisible();

});