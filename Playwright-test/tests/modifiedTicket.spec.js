
import { test, expect } from '@playwright/test';

test('Modified Ticket UI Test', async ({ page }) => {

  
  await page.addInitScript(() => {
    localStorage.setItem('user', JSON.stringify({
      user_id: 7,
      name: 'Nirasha',
      role: 'Customer'
    }));

    localStorage.setItem('access_token', 'test-token');
  });

  await page.route('**/bookings/user/7', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          booking_id: 22,
          user_id: 7,
          movie_id: 1,
          showtime_id: 3,
          movie_name: 'Terminator',
          visit_date: '2026-12-25',
          start_time: '14:30',
          show_start_datetime: '2026-12-25T14:30:00',
          hall_name: 'Hall 01',
          booked_seats: 'A1, A2',
          total: 2500,
          status: 'Confirmed',
          arrival_status: 'Not Arrived'
        }
      ])
    });
  });

  await page.route('**/movies*', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          movie_id: 1,
          movie_name: 'Terminator',
          showtime_id: 3,
          start_time: '14:30'
        }
      ])
    });
  });

  await page.route('**/seats/availability**', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          seat_id: 1,
          row_name: 'A',
          seat_number: 1,
          price: 1000,
          status: 'Available'
        },
        {
          seat_id: 2,
          row_name: 'A',
          seat_number: 2,
          price: 1000,
          status: 'Available'
        },
        {
          seat_id: 3,
          row_name: 'A',
          seat_number: 3,
          price: 1000,
          status: 'Booked'
        }
      ])
    });
  });

  await page.goto('http://localhost:5173/modified/22');

  await expect(page).toHaveURL(/\/modified\/22$/);

  await expect(
    page.getByRole('heading', { name: 'Modify Cinema Ticket' })
  ).toBeVisible();

  await expect(page.getByText('22', { exact: true })).toBeVisible();

  await expect(page.locator('select').nth(0)).toHaveValue('1');

  await expect(
    page.locator('input[type="date"]')
  ).toHaveValue('2026-12-25');

  await expect(page.locator('select').nth(1)).toHaveValue('3');

  await expect(
    page.getByRole('heading', { name: 'Select Your Seats' })
  ).toBeVisible();

  await expect(page.getByText('SCREEN', { exact: true })).toBeVisible();

  await expect(
    page.getByText('Selected Seats:')
  ).toBeVisible();

  await expect(page.getByText('A1, A2')).toBeVisible();

  await expect(
    page.getByRole('button', { name: 'Cancel', exact: true })
  ).toBeVisible();

  await expect(
    page.getByRole('button', { name: 'Modify Booking' })
  ).toBeVisible();

});



test('Change Movie Test', async ({ page }) => {

  
  await page.addInitScript(() => {
    localStorage.setItem('user', JSON.stringify({
      user_id: 7,
      name: 'Nirasha',
      role: 'Customer'
    }));

    localStorage.setItem('access_token', 'test-token');
  });

  
  await page.route('**/bookings/user/7', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          booking_id: 22,
          user_id: 7,
          movie_id: 1,
          showtime_id: 3,
          movie_name: 'Terminator',
          visit_date: '2026-12-25',
          show_start_datetime: '2026-12-25T14:30:00',
          booked_seats: 'A1, A2',
          total: 2500,
          status: 'Confirmed'
        }
      ])
    });
  });

  
  await page.route('**/movies*', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          movie_id: 1,
          movie_name: 'Terminator',
          showtime_id: 3,
          start_time: '14:30'
        },
        {
          movie_id: 2,
          movie_name: 'Superman',
          showtime_id: 4,
          start_time: '16:30'
        }
      ])
    });
  });

  // Mock seat availability API
  await page.route('**/seats/availability**', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          seat_id: 1,
          row_name: 'A',
          seat_number: 1,
          price: 1000,
          status: 'Available'
        }
      ])
    });
  });

  // Navigate
  await page.goto('http://localhost:5173/modified/22');

  // Change Movie
  await page.locator('select').nth(0).selectOption('2');

  // Check Movie dropdown value
  await expect(
    page.locator('select').nth(0)
  ).toHaveValue('2');

  // Check Showtime reset
  await expect(
    page.locator('select').nth(1)
  ).toHaveValue('');

});

test('Change Movie visit date', async ({ page }) => {

  
  await page.addInitScript(() => {
    localStorage.setItem('user', JSON.stringify({
      user_id: 7,
      name: 'Nirasha',
      role: 'Customer'
    }));

    localStorage.setItem('access_token', 'test-token');
  });

  
  await page.route('**/bookings/user/7', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          booking_id: 22,
          user_id: 7,
          movie_id: 1,
          showtime_id: 3,
          movie_name: 'Terminator',
          visit_date: '2026-12-25',
          show_start_datetime: '2026-12-25T14:30:00',
          booked_seats: 'A1, A2',
          total: 2500,
          status: 'Confirmed'
        }
      ])
    });
  });

  
  await page.route('**/movies*', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          movie_id: 1,
          movie_name: 'Terminator',
          showtime_id: 3,
          start_time: '14:30'
        },
        {
          movie_id: 2,
          movie_name: 'Superman',
          showtime_id: 4,
          start_time: '16:30'
        }
      ])
    });
  });

  // Mock seat availability API
  await page.route('**/seats/availability**', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          seat_id: 1,
          row_name: 'A',
          seat_number: 1,
          price: 1000,
          status: 'Available'
        }
      ])
    });
  });

  // Navigate
  await page.goto('http://localhost:5173/modified/22');


  // Change date
const dateInput = page.locator('input[type="date"]');

await expect(dateInput).toBeVisible();

// Enter new date
await dateInput.fill('2026-12-26');

// Verify changed date
await expect(dateInput).toHaveValue('2026-12-26');
  
  
});

test('Change Movie Showtime', async ({ page }) => {

  // Login setup
  await page.addInitScript(() => {
    localStorage.setItem('user', JSON.stringify({
      user_id: 7,
      name: 'Nirasha',
      role: 'Customer'
    }));

    localStorage.setItem('access_token', 'test-token');
  });

  await page.route('**/bookings/user/7', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          booking_id: 22,
          user_id: 7,
          movie_id: 1,
          showtime_id: 3,
          movie_name: 'Terminator',
          visit_date: '2026-12-25',
          show_start_datetime: '2026-12-25T14:30:00',
          booked_seats: 'A1, A2',
          total: 2500,
          status: 'Confirmed'
        }
      ])
    });
  });

  await page.route('**/movies*', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          movie_id: 1,
          movie_name: 'Terminator',
          showtime_id: 3,
          start_time: '14:30'
        },
        {
          movie_id: 2,
          movie_name: 'Superman',
          showtime_id: 4,
          start_time: '16:30'
        }
      ])
    });
  });

  await page.route('**/seats/availability**', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          seat_id: 1,
          row_name: 'A',
          seat_number: 1,
          price: 1000,
          status: 'Available'
        }
      ])
    });
  });

  await page.goto('http://localhost:5173/modified/22');

  await page.locator('select').nth(0).selectOption('2');

  await page.locator('select').nth(1).selectOption('4');

  await expect(
    page.locator('select').nth(1)
  ).toHaveValue('4');

});

test('Change Seat', async ({ page }) => {

  await page.addInitScript(() => {
    localStorage.setItem('user', JSON.stringify({
      user_id: 7,
      name: 'Nirasha',
      role: 'Customer'
    }));

    localStorage.setItem('access_token', 'test-token');
  });

  await page.route('**/bookings/user/7', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          booking_id: 22,
          user_id: 7,
          movie_id: 1,
          showtime_id: 3,
          movie_name: 'Terminator',
          visit_date: '2026-12-25',
          show_start_datetime: '2026-12-25T14:30:00',
          booked_seats: 'A1, A2',
          total: 2500,
          status: 'Confirmed'
        }
      ])
    });
  });

  await page.route('**/movies*', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          movie_id: 1,
          movie_name: 'Terminator',
          showtime_id: 3,
          start_time: '14:30'
        },
        {
          movie_id: 2,
          movie_name: 'Superman',
          showtime_id: 4,
          start_time: '16:30'
        }
      ])
    });
  });

  await page.route('**/seats/availability**', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          seat_id: 1,
          row_name: 'A',
          seat_number: 1,
          price: 1000,
          status: 'Available'
        },
        {
          seat_id: 2,
          row_name: 'A',
          seat_number: 2,
          price: 1000,
          status: 'Available'
        },
        {
          seat_id: 3,
          row_name: 'A',
          seat_number: 3,
          price: 1000,
          status: 'Available'
        }
      ])
    });
  });

  await page.goto('http://localhost:5173/modified/22');

  await page.locator('select').nth(0).selectOption('1');

  await page.locator('select').nth(1).selectOption('3');

  await page.getByText('A3', { exact: true }).click();

  await expect(
    page.locator('body')
).toContainText('A1, A2, A3');

});

test('Deselect Seat', async ({ page }) => {

  await page.addInitScript(() => {
    localStorage.setItem('user', JSON.stringify({
      user_id: 7,
      name: 'Nirasha',
      role: 'Customer'
    }));

    localStorage.setItem('access_token', 'test-token');
  });

  await page.route('**/bookings/user/7', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          booking_id: 22,
          user_id: 7,
          movie_id: 1,
          showtime_id: 3,
          movie_name: 'Terminator',
          visit_date: '2026-12-25',
          show_start_datetime: '2026-12-25T14:30:00',
          booked_seats: 'A1, A2',
          total: 2500,
          status: 'Confirmed'
        }
      ])
    });
  });

  await page.route('**/movies*', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          movie_id: 1,
          movie_name: 'Terminator',
          showtime_id: 3,
          start_time: '14:30'
        }
      ])
    });
  });

  await page.route('**/seats/availability**', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          seat_id: 1,
          row_name: 'A',
          seat_number: 1,
          price: 1000,
          status: 'Available'
        },
        {
          seat_id: 2,
          row_name: 'A',
          seat_number: 2,
          price: 1000,
          status: 'Available'
        }
      ])
    });
  });

  await page.goto('http://localhost:5173/modified/22');

  await expect(page.locator('body')).toContainText('A1, A2');

  await page.getByRole('button', { name: 'A1' }).click();

  await expect(page.locator('body')).toContainText('A2');
  await expect(page.locator('body')).not.toContainText('A1, A2');

});