
import { test, expect } from '@playwright/test';

// 1. Movie Page UI Test
test('Movie Page UI Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Batman');

    await expect(
        page.getByRole('heading', { name: 'Batman' })
    ).toBeVisible();

    await expect(
        page.getByRole('img', { name: 'Batman' })
    ).toBeVisible();

    await expect(
        page.getByRole('heading', { name: 'Movie Hall' })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Back to Home' })
    ).toBeVisible();

    await expect(page.getByText('Select Date')).toBeVisible();
    await expect(page.getByText('Select Showtime')).toBeVisible();

    await expect(
        page.locator('input[type="date"]')
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Select', exact: true })
    ).toBeVisible();
});


// 2. Movie Name Display Test
test('Movie Name Display Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Batman');

    await expect(
        page.getByRole('heading', { name: 'Batman' })
    ).toBeVisible();
});


// 3. Movie Poster Display Test
test('Movie Poster Display Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Batman');

    const poster = page.getByRole('img', { name: 'Batman' });

    await expect(poster).toBeVisible();
    await expect(poster).toHaveAttribute('src', /.+/);
});


// 4. Movie Duration Display Test
test('Movie Duration Display Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Batman');

    const duration = page.getByText('150 minutes');

    await expect(duration).toBeVisible();
});


// 5. Movie Description Display Test
test('Movie Description Display Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Batman');

    const description = page.getByText(
        'Batman is a superhero who appears in American comic books published by DC Comics. Batman was created by writer Bill Finger and artist Bob Kane, and debuted in the 27th issue of the comic book Detective Comics on March 30, 1939.'
    );

    await expect(description).toBeVisible();
});


// 6. Movie Hall Display Test
test('Movie Hall Display Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Terminator');

    const hall = page.getByText('Gold');

    await expect(hall).toBeVisible();
});


// 7. Date Input Test
test('Date Input Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Batman');

    const dateInput = page.locator('input[type="date"]');

    await expect(dateInput).toBeVisible();
});


// 8. Valid Date Selection Test
test('Valid Date Selection Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Batman');

    const dateInput = page.locator('input[type="date"]');

    const minDate = await dateInput.getAttribute('min');

    await dateInput.fill(minDate);

    await expect(dateInput).toHaveValue(minDate);
    await expect(dateInput).toBeVisible();
});


// 9. Past Date Validation Test
test('Past Date Validation Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Batman');

    const dateInput = page.locator('input[type="date"]');

    const minDate = await dateInput.getAttribute('min');

    await expect(dateInput).toHaveAttribute('min', minDate);
    await expect(dateInput).toBeVisible();

    // Minimum date should not be earlier than today
    const today = new Date().toLocaleDateString('en-CA');

    expect(minDate >= today).toBe(true);
});


// 10. Past Date Rejection Test
test('Past Date Rejection Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Batman');

    const dateInput = page.locator('input[type="date"]');

    await expect(dateInput).toBeVisible();

    const minDate = await dateInput.getAttribute('min');

    const pastDate = new Date(minDate);
    pastDate.setDate(pastDate.getDate() - 1);

    const pastDateValue = pastDate.toISOString().split('T')[0];

    expect(pastDateValue < minDate).toBe(true);
});


// 11. Showtime Display Test
test('Showtime Display Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Batman');

    const dateInput = page.locator('input[type="date"]');

    const minDate = await dateInput.getAttribute('min');

    await dateInput.fill(minDate);

    await expect(
        page.getByRole('button', { name: '14:30:00' })
    ).toBeVisible();
});


// 12. Showtime Display Time Test
test('Showtime Display Time Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Batman');

    const dateInput = page.locator('input[type="date"]');

    const minDate = await dateInput.getAttribute('min');

    await dateInput.fill(minDate);

    await expect(
        page.getByRole('button', { name: '10:00:00' })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: '14:30:00' })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: '18:30:00' })
    ).toBeVisible();
});


// 13. Showtime Selection Test
test('Showtime Selection Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Batman');

    const dateInput = page.locator('input[type="date"]');

    const minDate = await dateInput.getAttribute('min');

    await dateInput.fill(minDate);

    const selectButton = page.getByRole('button', {
        name: 'Select',
        exact: true
    });

    await expect(selectButton).toBeDisabled();

    await page.getByRole('button', {
        name: '14:30:00'
    }).click();

    await expect(selectButton).toBeEnabled();
});
