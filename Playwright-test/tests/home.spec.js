import { test, expect } from '@playwright/test';

test('Home Page UI Test', async ({ page }) => {

    await page.goto('http://localhost:5173/');

    await expect(
        page.getByRole('heading', {
            name: 'Welcome to Cinema Seat Booking'
        })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Admin' })
    ).toBeVisible();

    await expect(
        page.getByRole('heading', { name: 'Offers For You' })
    ).toBeVisible();

    await expect(
        page.getByRole('heading', { name: 'Now Showing' })
    ).toBeVisible();

    await expect(
        page.getByRole('heading', { name: 'Why Choose Us?' })
    ).toBeVisible();

});