
import { test, expect } from '@playwright/test';

test('Seat Selection Page UI Test', async ({ page }) => {

    await page.goto('http://localhost:5173/');

    await page.evaluate(() => {
        window.history.replaceState(
            {
                usr: {
                    movie_id: 1,
                    movie_name: 'Superman',
                    showtime_id: 1,
                    show_date: '2026-12-14',
                    start_time: '14:30'
                },
                key: 'test',
                idx: 0
            },
            '',
            '/seat-selection'
        );
    });

    await page.reload();

    // Movie and showtime details
    await expect(page.getByText('Superman', { exact: true })).toBeVisible();
    await expect(page.locator('.ss-meta')).toContainText('2026-12-14');
    await expect(page.locator('.ss-meta')).toContainText('14:30');

    // Seat legend
    await expect(page.getByText('Available', { exact: true })).toBeVisible();
    await expect(page.getByText('Selected', { exact: true })).toBeVisible();
    await expect(page.getByText('Booked', { exact: true })).toBeVisible();
    await expect(page.getByText('Temporarily Locked', { exact: true })).toBeVisible();

    // Booking Summary
    await expect(page.getByText('Booking Summary')).toBeVisible();
    await expect(page.getByText('No seats selected')).toBeVisible();

    // Book Now button
    await expect(
        page.getByRole('button', { name: 'Book Now' })
    ).toBeVisible();

});
