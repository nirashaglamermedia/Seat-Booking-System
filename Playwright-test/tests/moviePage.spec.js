import { test, expect } from '@playwright/test';

test('Movie Page UI Test', async ({ page }) => {

    await page.goto('http://localhost:5173/movie-page/Terminator');

    await expect(
        page.getByRole('heading', { name: 'Terminator' })
    ).toBeVisible();

    await expect(
        page.getByRole('img', { name: 'Terminator' })
    ).toBeVisible();

    await expect(
        page.getByRole('heading', { name: 'Movie Hall' })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Back to Home' })
    ).toBeVisible();

    await expect(
        page.getByText('Select Date')
    ).toBeVisible();

    await expect(
        page.getByText('Select Showtime')
    ).toBeVisible();

    await expect(
        page.locator('input[type="date"]')
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Select', exact: true })
    ).toBeVisible();

});

test('Movie Name Display Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Terminator');

    await expect(
        page.getByRole('heading', { name: 'Terminator' })
    ).toBeVisible();
});

test('Movie Poster Display Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Terminator');

    const poster = page.getByRole('img', { name: 'Terminator' });

    await expect(poster).toBeVisible();
    await expect(poster).toHaveAttribute('src', /.+/);
});

test('Movie Duration Display Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Terminator');

    const Duration = page.getByText('120 minutes');

    await expect(Duration).toBeVisible();
    
});

test('Movie Description Display Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Terminator');

    const description = page.getByText('The Terminator, a cyborg assassin from the future, attempts to find and kill Sarah Connor, a waitress who is destined to give birth to a man who will save humankind from extinction.');

    await expect(description).toBeVisible();
    
});

test('Movie Hall Display Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Terminator');

    const hall = page.getByText('Gold');

    await expect(hall).toBeVisible();
    
});

test('Date Input Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Superman');

    const date = page.locator('input[type="date"]')
    await expect(date).toBeVisible();
    
});

test('Valid Date Selection Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Superman');
    const dateInput = page.locator('input[type="date"]')
    await dateInput.fill('2026-12-14');
    await expect(dateInput).toHaveValue('2026-12-14');
    await expect(dateInput).toBeVisible();    
});

test('Past Date Validation Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Superman');

    const dateInput = page.locator('input[type="date"]');

    const today = new Date().toISOString().split('T')[0];

    await expect(dateInput).toHaveAttribute('min', today);
    await expect(dateInput).toBeVisible();
});

test('Past Date Rejection Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Superman');

    const dateInput = page.locator('input[type="date"]');

    await expect(dateInput).toBeVisible();

    const minDate = await dateInput.getAttribute('min');

    const pastDate = '2026-12-12';

    expect(pastDate < minDate).toBe(true);
});

test('Showtime Display Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Superman');

    const dateInput = page.locator('input[type="date"]');
    await dateInput.fill('2026-12-14');

    const showtimeButton = page.getByRole('button', {
        name: '14:30:00'
    });

    await expect(showtimeButton).toBeVisible();
});

test('Showtime Display  time Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Superman');

    const dateInput = page.locator('input[type="date"]');

    await dateInput.fill('2026-12-14');

    await expect(
        page.getByRole('button', { name: '10:30:00' })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: '14:30:00' })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: '18:30:00' })
    ).toBeVisible();
});

test('Showtime Selection Test', async ({ page }) => {
    await page.goto('http://localhost:5173/movie-page/Superman');

    const dateInput = page.locator('input[type="date"]');

    await dateInput.fill('2026-12-14');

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