
import { test, expect } from '@playwright/test';

test('View Ticket UI Test', async ({ page }) => {

  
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
          movie_name: 'Terminator',
          visit_date: '2026-12-20',
          start_time: '14:30',
          hall_name: 'Hall 01',
          booked_seats: 'A1, A2',
          total: 2500,
          status: 'Confirmed',
          arrival_status: 'Not Arrived'
        }
      ])
    });
  });

 
  await page.goto('http://localhost:5173/view/22');

  
  await expect(page).toHaveURL(/\/view\/22$/);

  
  await expect(
    page.getByRole('heading', { name: 'Cinema Ticket' })
  ).toBeVisible();

  await expect(
    page.getByRole('heading', { name: 'View Ticket' })
  ).toBeVisible();

  
  await expect(page.getByText('Booking ID', { exact: true })).toBeVisible();
  await expect(page.getByText('Movie Name', { exact: true })).toBeVisible();
  await expect(page.getByText('Visit Date', { exact: true })).toBeVisible();
  await expect(page.getByText('Showtime', { exact: true })).toBeVisible();
  await expect(page.getByText('Hall Name', { exact: true })).toBeVisible();
  await expect(page.getByText('Seats', { exact: true })).toBeVisible();
  await expect(page.getByText('Total Price', { exact: true })).toBeVisible();

  
  await expect(page.getByText('Terminator')).toBeVisible();
  await expect(page.getByText('Hall 01')).toBeVisible();
  await expect(page.getByText('A1, A2')).toBeVisible();
  await expect(page.getByText('Rs. 2500.00')).toBeVisible();

 
  await expect(
    page.getByRole('button', { name: /Back/ })
  ).toBeVisible();

  await expect(
    page.getByRole('button', { name: 'Print Ticket' })
  ).toBeVisible();
});
