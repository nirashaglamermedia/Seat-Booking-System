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


test('Active Movie Display Test', async ({ page }) => {

    await page.route('http://localhost:3001/movies', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify([
                {
                    movie_id: 1,
                    movie_name: 'Terminator',
                    status: 'Active',
                    duration_minutes: 120,
                    description: 'Action movie',
                    poster_url: ''
                }
            ])
        });
    });

    await page.goto('http://localhost:5173/');

    await expect(page.getByText('Terminator')).toBeVisible();

    await expect(page.getByText('120 minutes')).toBeVisible();

});

test('Inactive Movie Filter Test', async ({ page }) => {

    await page.route('http://localhost:3001/movies', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify([
                {
                    movie_id: 1,
                    movie_name: 'Tester',
                    status: 'Inactive',
                    duration_minutes: 160,
                    description: 'Action movie',
                    poster_url: ''
                }
            ])
        });
    });

    await page.goto('http://localhost:5173/');

    await expect(page.getByText('Tester')).not.toBeVisible();

    await expect(page.getByText('160 minutes')).not.toBeVisible();

});


test('Movie API Error Test', async ({ page }) => {

    await page.route('http://localhost:3001/movies', async route => {
        await route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({
                message: 'Internal Server Error'
            })
        });
    });

    await page.goto('http://localhost:5173/');

    await expect(
        page.getByText('Failed to load movies. Please try again.')
    ).toBeVisible();

});


test('API Request Verification', async ({ page }) => {

    await page.route('http://localhost:3001/movies', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify([
                {
                    movie_id: 1,
                    movie_name: 'Terminator',
                    status: 'Active',
                    duration_minutes: 120,
                    description: 'Action movie',
                    poster_url: ''
                }
            ])
        });
    });

    const requestPromise = page.waitForRequest(
        'http://localhost:3001/movies'
    );

    const responsePromise = page.waitForResponse(
        response => response.url() === 'http://localhost:3001/movies'
    );

    await page.goto('http://localhost:5173/');

    const request = await requestPromise;
    const response = await responsePromise;

    await expect(page.getByText('Terminator')).toBeVisible();
    await expect(page.getByText('120 minutes')).toBeVisible();

    expect(request.method()).toBe('GET');
    expect(response.status()).toBe(200);
});
