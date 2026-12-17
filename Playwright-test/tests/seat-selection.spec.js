
import { test, expect } from '@playwright/test';

// Reusable seat data
const createSeats = (count, status = 'Available') =>
    Array.from({ length: count }, (_, index) => ({
        seat_id: index + 1,
        row_name: 'A',
        seat_number: index + 1,
        price: 1000,
        status
    }));

// Reusable route state
async function openSeatSelection(page, user = null) {
    await page.goto('http://localhost:5173/');

    await page.evaluate((userData) => {
        localStorage.clear();

        if (userData) {
            localStorage.setItem('user', JSON.stringify(userData));
        }

        window.history.replaceState(
            {
                usr: {
                    movie_id: 1,
                    movie_name: 'Superman',
                    showtime_id: 1,
                    show_date: '2026-12-20',
                    start_time: '14:30'
                },
                key: 'test',
                idx: 0
            },
            '',
            '/seat-selection'
        );
    }, user);

    await page.reload();
}

// Reusable API mocks
async function mockSeatAPIs(page, seatData) {
    await page.route('**/seats/availability**', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(seatData)
        });
    });

    await page.route('**/bookings/lock-seats', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                message: 'Seats locked successfully'
            })
        });
    });

    await page.route('**/bookings/release-seats', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                message: 'Seats released successfully'
            })
        });
    });
}

// 1. Seat Selection Page UI Test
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

    await expect(
        page.getByText('Superman', { exact: true })
    ).toBeVisible();

    await expect(page.locator('.ss-meta'))
        .toContainText('2026-12-14');

    await expect(page.locator('.ss-meta'))
        .toContainText('14:30');

    await expect(
        page.getByText('Available', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByText('Selected', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByText('Booked', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByText('Temporarily Locked', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByText('Booking Summary')
    ).toBeVisible();

    await expect(
        page.getByText('No seats selected')
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Book Now' })
    ).toBeVisible();
});

// 2. Available Seat Selection Test
test('Available Seat Selection Test', async ({ page }) => {
    await mockSeatAPIs(page, createSeats(2));
    await openSeatSelection(page);

    const seats = page.locator('.ss-seats button');

    await expect(seats).toHaveCount(2);

    const summary = page.locator('.ss-card').filter({
        hasText: 'Booking Summary'
    });

    await seats.nth(0).click();

    await expect(summary).toContainText('A1');

    await expect(
        summary.locator('.ss-line').first()
    ).toContainText('1');
});

// 3. Deselect Selected Seat Test
test('Deselect Selected Seat Test', async ({ page }) => {
    await mockSeatAPIs(page, createSeats(2));
    await openSeatSelection(page);

    const seats = page.locator('.ss-seats button');

    await expect(seats).toHaveCount(2);

    const firstSeat = seats.nth(0);

    const summary = page.locator('.ss-card').filter({
        hasText: 'Booking Summary'
    });

    await firstSeat.click();

    await expect(summary).toContainText('A1');

    await expect(
        summary.locator('.ss-line').first()
    ).toContainText('1');

    await expect(firstSeat).toBeEnabled();

    await firstSeat.click();

    await expect(
        summary.getByText('No seats selected')
    ).toBeVisible();

    await expect(
        summary.locator('.ss-line').first()
    ).toContainText('0');
});

// 4. Booked Seat Selection Prevention Test
test('Booked Seat Selection Prevention Test', async ({ page }) => {
    const seatData = [
        {
            seat_id: 1,
            row_name: 'A',
            seat_number: 1,
            price: 1000,
            status: 'Booked'
        },
        {
            seat_id: 2,
            row_name: 'A',
            seat_number: 2,
            price: 1000,
            status: 'Available'
        }
    ];

    await mockSeatAPIs(page, seatData);
    await openSeatSelection(page);

    const seats = page.locator('.ss-seats button');

    await expect(seats).toHaveCount(2);

    await expect(seats.nth(0)).toBeDisabled();
    await expect(seats.nth(1)).toBeEnabled();

    await seats.nth(1).click();

    const summary = page.locator('.ss-card').filter({
        hasText: 'Booking Summary'
    });

    await expect(summary).toContainText('A2');

    await expect(
        summary.locator('.ss-line').first()
    ).toContainText('1');

    await expect(summary).not.toContainText('A1');
});

// 5. Automatic Discount for 3rd Seat
test('Automatic Discount for 3rd Seat', async ({ page }) => {
    await mockSeatAPIs(page, createSeats(3));
    await openSeatSelection(page);

    const seats = page.getByRole('button', {
        name: /^[1-3]$/
    });

    await expect(seats).toHaveCount(3);

    for (let i = 0; i < 3; i++) {
        await seats.nth(i).click();
    }

    const summary = page.locator('.ss-card').filter({
        hasText: 'Booking Summary'
    });

    await expect(summary).toContainText('A1');
    await expect(summary).toContainText('A2');
    await expect(summary).toContainText('A3');

    await expect(
        summary.locator('.ss-line').first()
    ).toContainText('3');
});

// 7. No Seat Selected Test
// 7. No Seat Selected Test
test('No Seat Selected Test', async ({ page }) => {

    await mockSeatAPIs(page, createSeats(3));

    await openSeatSelection(page);

    const summary = page.locator('.ss-card').filter({
        hasText: 'Booking Summary'
    });

    // Booking Summary should be visible
    await expect(summary).toBeVisible();

    // Initially no seats should be selected
    await expect(
        summary.getByText('No seats selected')
    ).toBeVisible();

    // Verify that no seat names appear in the summary
    await expect(summary).not.toContainText('A1');
    await expect(summary).not.toContainText('A2');
    await expect(summary).not.toContainText('A3');
});

// 6. Temporarily Locked Seat Prevention Test
test('Temporarily Locked Seat Prevention Test', async ({ page }) => {

    const seatData = [
        {
            seat_id: 1,
            row_name: 'A',
            seat_number: 1,
            price: 1000,
            status: 'Temporarily Locked'
        },
        {
            seat_id: 2,
            row_name: 'A',
            seat_number: 2,
            price: 1000,
            status: 'Available'
        }
    ];

    // Mock API responses
    await mockSeatAPIs(page, seatData);

    // Open Seat Selection Page
    await openSeatSelection(page);

    const seats = page.locator('.ss-seats button');

    // Verify seat buttons
    await expect(seats).toHaveCount(2);

    // A1 is temporarily locked
    await expect(seats.nth(0)).toBeDisabled();

    // A2 is available
    await expect(seats.nth(1)).toBeEnabled();

    // Select available seat A2
    await seats.nth(1).click();

    const summary = page.locator('.ss-card').filter({
        hasText: 'Booking Summary'
    });

    // Verify A2 is selected
    await expect(summary).toContainText('A2');

    // Verify only one seat is selected
    await expect(
        summary.locator('.ss-line').first()
    ).toContainText('1');

    // Verify A1 is not selected
    await expect(summary).not.toContainText('A1');
});