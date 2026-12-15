# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home.spec.js >> Movie API Error Test
- Location: tests\home.spec.js:87:1

# Error details

```
Error: page.goto: NS_ERROR_CONNECTION_REFUSED
Call log:
  - navigating to "http://localhost:5173/", waiting until "load"

```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | test('Home Page UI Test', async ({ page }) => {
  4   | 
  5   |     await page.goto('http://localhost:5173/');
  6   | 
  7   |     await expect(
  8   |         page.getByRole('heading', {
  9   |             name: 'Welcome to Cinema Seat Booking'
  10  |         })
  11  |     ).toBeVisible();
  12  | 
  13  |     await expect(
  14  |         page.getByRole('button', { name: 'Admin' })
  15  |     ).toBeVisible();
  16  | 
  17  |     await expect(
  18  |         page.getByRole('heading', { name: 'Offers For You' })
  19  |     ).toBeVisible();
  20  | 
  21  |     await expect(
  22  |         page.getByRole('heading', { name: 'Now Showing' })
  23  |     ).toBeVisible();
  24  | 
  25  |     await expect(
  26  |         page.getByRole('heading', { name: 'Why Choose Us?' })
  27  |     ).toBeVisible();
  28  | 
  29  | });
  30  | 
  31  | 
  32  | test('Active Movie Display Test', async ({ page }) => {
  33  | 
  34  |     await page.route('http://localhost:3001/movies', async route => {
  35  |         await route.fulfill({
  36  |             status: 200,
  37  |             contentType: 'application/json',
  38  |             body: JSON.stringify([
  39  |                 {
  40  |                     movie_id: 1,
  41  |                     movie_name: 'Terminator',
  42  |                     status: 'Active',
  43  |                     duration_minutes: 120,
  44  |                     description: 'Action movie',
  45  |                     poster_url: ''
  46  |                 }
  47  |             ])
  48  |         });
  49  |     });
  50  | 
  51  |     await page.goto('http://localhost:5173/');
  52  | 
  53  |     await expect(page.getByText('Terminator')).toBeVisible();
  54  | 
  55  |     await expect(page.getByText('120 minutes')).toBeVisible();
  56  | 
  57  | });
  58  | 
  59  | test('Inactive Movie Filter Test', async ({ page }) => {
  60  | 
  61  |     await page.route('http://localhost:3001/movies', async route => {
  62  |         await route.fulfill({
  63  |             status: 200,
  64  |             contentType: 'application/json',
  65  |             body: JSON.stringify([
  66  |                 {
  67  |                     movie_id: 1,
  68  |                     movie_name: 'Tester',
  69  |                     status: 'Inactive',
  70  |                     duration_minutes: 160,
  71  |                     description: 'Action movie',
  72  |                     poster_url: ''
  73  |                 }
  74  |             ])
  75  |         });
  76  |     });
  77  | 
  78  |     await page.goto('http://localhost:5173/');
  79  | 
  80  |     await expect(page.getByText('Tester')).not.toBeVisible();
  81  | 
  82  |     await expect(page.getByText('160 minutes')).not.toBeVisible();
  83  | 
  84  | });
  85  | 
  86  | 
  87  | test('Movie API Error Test', async ({ page }) => {
  88  | 
  89  |     await page.route('http://localhost:3001/movies', async route => {
  90  |         await route.fulfill({
  91  |             status: 500,
  92  |             contentType: 'application/json',
  93  |             body: JSON.stringify({
  94  |                 message: 'Internal Server Error'
  95  |             })
  96  |         });
  97  |     });
  98  | 
> 99  |     await page.goto('http://localhost:5173/');
      |                ^ Error: page.goto: NS_ERROR_CONNECTION_REFUSED
  100 | 
  101 |     await expect(
  102 |         page.getByText('Failed to load movies. Please try again.')
  103 |     ).toBeVisible();
  104 | 
  105 | });
  106 | 
  107 | 
  108 | test('API Request Verification', async ({ page }) => {
  109 | 
  110 |     await page.route('http://localhost:3001/movies', async route => {
  111 |         await route.fulfill({
  112 |             status: 200,
  113 |             contentType: 'application/json',
  114 |             body: JSON.stringify([
  115 |                 {
  116 |                     movie_id: 1,
  117 |                     movie_name: 'Terminator',
  118 |                     status: 'Active',
  119 |                     duration_minutes: 120,
  120 |                     description: 'Action movie',
  121 |                     poster_url: ''
  122 |                 }
  123 |             ])
  124 |         });
  125 |     });
  126 | 
  127 |     const requestPromise = page.waitForRequest(
  128 |         'http://localhost:3001/movies'
  129 |     );
  130 | 
  131 |     const responsePromise = page.waitForResponse(
  132 |         response => response.url() === 'http://localhost:3001/movies'
  133 |     );
  134 | 
  135 |     await page.goto('http://localhost:5173/');
  136 | 
  137 |     const request = await requestPromise;
  138 |     const response = await responsePromise;
  139 | 
  140 |     await expect(page.getByText('Terminator')).toBeVisible();
  141 |     await expect(page.getByText('120 minutes')).toBeVisible();
  142 | 
  143 |     expect(request.method()).toBe('GET');
  144 |     expect(response.status()).toBe(200);
  145 | });
  146 | 
```