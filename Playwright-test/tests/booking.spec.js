
import { test, expect } from '@playwright/test';

// Test data
const bookingData = {
    user: {
        user_id: 1,
        name: 'Test Customer'
    },
    selectedSeats: ['A1', 'A2', 'A3'],
    selectedSeatIds: [1, 2, 3],
    subtotal: 3000,
    totalPrice: 2500,
    showtime_id: '1',
    visit_date: '2026-12-20',
    start_time: '14:30',
    movie_name: 'Batman'
};

// Open Booking Page with test data
async function openBookingPage(page, options = {}) {
    const {
        seats = bookingData.selectedSeats,
        seatIds = bookingData.selectedSeatIds,
        user = bookingData.user,
        lockToken = 'test-lock-token',
        totalPrice = bookingData.totalPrice,
        subtotal = bookingData.subtotal
    } = options;

    await page.addInitScript((data) => {
        localStorage.clear();
        sessionStorage.clear();
        localStorage.setItem('access_token', 'test-access-token');

        if (data.user) {
            localStorage.setItem('user', JSON.stringify(data.user));
        }

        localStorage.setItem('selectedSeats', JSON.stringify(data.seats));
        localStorage.setItem('selectedSeatIds', JSON.stringify(data.seatIds));
        localStorage.setItem('totalPrice', String(data.totalPrice));
        localStorage.setItem('subtotal', String(data.subtotal));

        localStorage.setItem('showtime_id', '1');
        localStorage.setItem('visit_date', '2026-12-20');
        localStorage.setItem('start_time', '14:30');
        localStorage.setItem('movie_name', 'Batman');

        if (data.lockToken) {
            sessionStorage.setItem('lock_token', data.lockToken);
        }
    }, {
        user,
        seats,
        seatIds,
        lockToken,
        totalPrice,
        subtotal
    });

    // Mock membership API
    await page.route('**/memberships**', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify([])
        });
    });

    await page.goto('http://localhost:5173/booking');

    console.log('Current URL:', page.url());

        await page.screenshot({
        path: 'booking-debug.png',
        fullPage: true
        });
}

// Coupon API response
const validCoupon = {
    user_id: 1,
    coupon_code: 'TEST10',
    status: 'Available',
    discount_percentage: 10,
    expires_at: '2027-12-19T23:59:59.000Z'
};


// 1. Booking Page UI Test
test('Booking Page UI Test', async ({ page }) => {
    await openBookingPage(page);

    await expect(
        page.getByText('Review Your Booking')
    ).toBeVisible();

    await expect(
        page.getByText('Movie Details')
    ).toBeVisible();

    await expect(
        page.getByText('Batman')
    ).toBeVisible();

    await expect(
        page.getByText('Selected Seats')
    ).toBeVisible();

    await expect(
        page.getByText('A1', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Confirm Booking' })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Cancel and Return' })
    ).toBeVisible();
});


// // 2. Movie Details Test
test('Display Correct Movie Details', async ({ page }) => {
    await openBookingPage(page);

    await expect(page.getByText('Batman')).toBeVisible();
    await expect(page.getByText('2026-12-20')).toBeVisible();
    await expect(page.getByText('14:30')).toBeVisible();
});


// // 3. Selected Seats Test
test('Display All Selected Seats', async ({ page }) => {
    await openBookingPage(page);

    for (const seat of bookingData.selectedSeats) {
        await expect(
            page.getByText(seat, { exact: true })
        ).toBeVisible();
    }

    await expect(
        page.getByText('3', { exact: true })
    ).toBeVisible();
});


// // 4. Price Summary Test
test('Display Correct Price Details', async ({ page }) => {
    await openBookingPage(page);

    await expect(page.getByText('Rs. 3000.00')).toBeVisible();
    await expect(page.getByText('Rs. 500.00')).toBeVisible();
    await expect(page.getByText('Rs. 2500.00')).toBeVisible();
});


// // 5. No Seats Selected Test
test('Show Warning When No Seats Are Selected', async ({ page }) => {
    await openBookingPage(page, {
        seats: [],
        seatIds: []
    });

    await expect(
        page.getByText('No seats selected. Please select seats first.')
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Confirm Booking' })
    ).toBeDisabled();
});


// // 6. Edit Seats Navigation Test
test('Navigate to Seat Selection When Edit Seats Is Clicked', async ({ page }) => {
    await openBookingPage(page);

    await page.getByRole('button', { name: 'Edit Seats' }).click();

    await expect(page).toHaveURL(/seat-selection/);
});


// // 7. Cancel Booking Test
test('Navigate to My Booking When Cancel Is Clicked', async ({ page }) => {
    await openBookingPage(page);

    await page.getByRole('button', {
        name: 'Cancel and Return'
    }).click();

    await expect(page).toHaveURL(/my-booking/);
});

// // 8. Apply Valid Coupon Test



test('Apply Valid Coupon Successfully', async ({ page }) => {

    await page.route('**/coupons/user/1', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(validCoupon)
        });
    });

    await openBookingPage(page);

    await page.getByPlaceholder('Enter coupon code').fill('TEST10');

    await page.getByRole('button', {
        name: 'Apply'
    }).click();

    // Verify coupon code
    await expect(
        page.getByText('TEST10', { exact: true })
    ).toBeVisible();

    // Verify success message
    await expect(
        page.getByText('Coupon successfully applied!', { exact: true })
    ).toBeVisible();

    // Verify percentage inside the visible coupon success alert
    const couponSuccess = page.locator('.bk-coupon .alert-success');

    await expect(
        couponSuccess.locator('.badge.bg-success')
    ).toHaveText('10% OFF');

    // Verify final amount
    await expect(
        page.getByRole('heading', { name: 'Rs. 2250.00' })
    ).toBeVisible();
});





// // 9. Confirm Booking Success Test
test('Confirm Booking Successfully', async ({ page }) => {
    await openBookingPage(page);

    let bookingRequest;

    await page.route('**/bookings', async route => {
        if (route.request().method() === 'POST') {
            bookingRequest = route.request().postDataJSON();

            await route.fulfill({
                status: 201,
                contentType: 'application/json',
                body: JSON.stringify({
                    booking_id: 101,
                    final_total: 2500
                })
            });
        } else {
            await route.continue();
        }
    });

    await page.getByRole('button', {
        name: 'Confirm Booking'
    }).click();

    await expect(
        page.getByText('Booking Successful', { exact: true })
    ).toBeVisible();

    expect(bookingRequest.user_id).toBe(1);
    expect(bookingRequest.showtime_id).toBe(1);
    expect(bookingRequest.visit_date).toBe('2026-12-20');
    expect(bookingRequest.seats).toEqual([
        { seat_id: 1 },
        { seat_id: 2 },
        { seat_id: 3 }
    ]);
    expect(bookingRequest.lock_token).toBe('test-lock-token');

    await expect(
        page.getByText(/Booking ID is 101/i)
    ).toBeVisible();
});


