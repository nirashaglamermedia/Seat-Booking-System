
import { test, expect } from '@playwright/test';

const bookingData = [
    {
        booking_id: 1,
        user_id: 7,
        booking_date: '2026-12-15',
        booked_seats: 'A1, A2',
        movie_name: 'Terminator',
        visit_date: '2026-12-20',
        start_time: '14:30:00',
        total: 2500,
        status: 'Confirmed',
        arrival_status: 'Not Arrived'
    }
];

async function setupUser(page) {
    await page.addInitScript(() => {
        localStorage.setItem(
            'user',
            JSON.stringify({
                user_id: 7,
                name: 'Nirasha',
                username: 'nirasha'
            })
        );

        localStorage.setItem('access_token', 'test-token');
    });
}


// 1. My Booking Page UI Test
test('My Booking Page UI Test', async ({ page }) => {
    await setupUser(page);

    await page.route('**/bookings/user/7', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify([])
        });
    });

    await page.goto('http://localhost:5173/my-booking');

    await expect(
        page.getByRole('heading', { name: 'My Bookings' })
    ).toBeVisible();

    await expect(
        page.getByText('Manage your cinema bookings and confirm your arrival.')
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Add Booking' })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Logout' })
    ).toBeVisible();

    await expect(
        page.getByRole('heading', { name: 'Booking Details' })
    ).toBeVisible();
});


// 2. Booking Table Headers Test
test('Booking Table Headers Test', async ({ page }) => {
    await setupUser(page);

    await page.route('**/bookings/user/7', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify([])
        });
    });

    await page.goto('http://localhost:5173/my-booking');

    const headers = [
        'Booking Date',
        'Seats',
        'Movie Name',
        'Visit Date',
        'Showtime',
        'Total Price',
        'Tickect',
        'Status',
        'Action'
    ];

    for (const header of headers) {
        await expect(
            page.getByRole('columnheader', { name: header })
        ).toBeVisible();
    }
});


// 3. No Bookings Display Test
test('No Bookings Display Test', async ({ page }) => {
    await setupUser(page);

    await page.route('**/bookings/user/7', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify([])
        });
    });

    await page.goto('http://localhost:5173/my-booking');

    await expect(
        page.getByRole('heading', { name: 'No Bookings Found' })
    ).toBeVisible();

    await expect(
        page.getByText("You haven't made any cinema bookings yet.")
    ).toBeVisible();

    await expect(
        page.getByText('0 Bookings')
    ).toBeVisible();
});


// 4. Booking Details Display Test
test('Booking Details Display Test', async ({ page }) => {
    await setupUser(page);

    await page.route('**/bookings/user/7', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(bookingData)
        });
    });

    await page.goto('http://localhost:5173/my-booking');

    const bookingRow = page.locator('tbody tr').first();

    await expect(bookingRow).toContainText('Terminator');
    await expect(bookingRow).toContainText('A1, A2');
    await expect(bookingRow).toContainText('14:30:00');
    await expect(bookingRow).toContainText('Rs. 2500.00');
    await expect(bookingRow).toContainText('Confirmed');

    await expect(
        page.getByText('1 Bookings')
    ).toBeVisible();
});


// 5. Booking Action Buttons Test
test('Booking Action Buttons Test', async ({ page }) => {
    await setupUser(page);

    await page.route('**/bookings/user/7', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(bookingData)
        });
    });

    await page.goto('http://localhost:5173/my-booking');

    const bookingRow = page.locator('tbody tr').first();

    await expect(
        bookingRow.getByRole('button', { name: 'View' })
    ).toBeVisible();

    await expect(
        bookingRow.getByRole('button', { name: 'Modify' })
    ).toBeVisible();

    await expect(
        bookingRow.getByRole('button', { name: 'I Have Arrived' })
    ).toBeVisible();
});


// 6. Arrived Status Test
test('Arrived Status Test', async ({ page }) => {
    await setupUser(page);

    const arrivedBooking = [
        {
            ...bookingData[0],
            arrival_status: 'Arrived'
        }
    ];

    await page.route('**/bookings/user/7', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(arrivedBooking)
        });
    });

    await page.goto('http://localhost:5173/my-booking');

    await expect(
        page.getByRole('button', { name: 'Arrival Confirmed' })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Arrival Confirmed' })
    ).toBeDisabled();
});


// 7. Cancelled Booking Test
test('Cancelled Booking Test', async ({ page }) => {
    await setupUser(page);

    const cancelledBooking = [
        {
            ...bookingData[0],
            status: 'Cancelled'
        }
    ];

    await page.route('**/bookings/user/7', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(cancelledBooking)
        });
    });

    await page.goto('http://localhost:5173/my-booking');

    await expect(
        page.getByText('Cancelled', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Not Available' })
    ).toBeDisabled();
});


// 8. Booking API Error Test
test('Booking API Error Test', async ({ page }) => {
    await setupUser(page);

    await page.route('**/bookings/user/7', async route => {
        await route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({
                message: 'Internal Server Error'
            })
        });
    });

    await page.goto('http://localhost:5173/my-booking');

    await expect(
        page.getByText('Failed to load bookings. Please try again.')
    ).toBeVisible();
});


// 9. Add Booking Navigation Test
test('Add Booking Navigation Test', async ({ page }) => {
    await setupUser(page);

    await page.route('**/bookings/user/7', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify([])
        });
    });

    await page.goto('http://localhost:5173/my-booking');

    await page.getByRole('button', { name: 'Add Booking' }).click();

    await expect(page).toHaveURL('http://localhost:5173/');
});


// 10. Logout Test
test('Logout Test', async ({ page }) => {
    await setupUser(page);

    await page.route('**/bookings/user/7', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify([])
        });
    });

    await page.goto('http://localhost:5173/my-booking');

    await page.getByRole('button', { name: 'Logout' }).click();

    await expect(page).toHaveURL('http://localhost:5173/');

    const userData = await page.evaluate(() => {
        return localStorage.getItem('user');
    });

    const token = await page.evaluate(() => {
        return localStorage.getItem('access_token');
    });

    expect(userData).toBeNull();
    expect(token).toBeNull();
});
