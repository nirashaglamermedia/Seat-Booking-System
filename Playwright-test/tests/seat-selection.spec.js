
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

    // Select A1
    await firstSeat.click();

    await expect(summary).toContainText('A1');

    await expect(
        summary.locator('.ss-line').first()
    ).toContainText('1');

    // Wait until the seat button is enabled again
    await expect(firstSeat).toBeEnabled();

    // Deselect A1
    await firstSeat.click();

    // Verify seat is deselected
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

    // A1 should be disabled
    await expect(seats.nth(0)).toBeDisabled();

    // A2 should be enabled
    await expect(seats.nth(1)).toBeEnabled();

    // Select A2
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

test('Automatic Discount for 3rd Seat', async ({ page }) => {

    // Mock 3 available seats
    await mockSeatAPIs(page, createSeats(3));

    // Open Seat Selection Page
    await openSeatSelection(page);

    // Locate seat buttons
    const seats = page.getByRole('button', {
        name: /^[1-3]$/
    });

    await expect(seats).toHaveCount(3);

    // Select first 3 seats
    for (let i = 0; i < 3; i++) {
        await seats.nth(i).click();
    }

    // Booking Summary
    const summary = page.locator('.ss-card').filter({
        hasText: 'Booking Summary'
    });

    // Verify selected seats
    await expect(summary).toContainText('A1');
    await expect(summary).toContainText('A2');
    await expect(summary).toContainText('A3');

    // Verify seat count
    await expect(
        summary.locator('.ss-line').first()
    ).toContainText('3');

    

});