
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    
    await page.goto('http://localhost:5173/add-user');
});

// 1. Display Add User Form
test('Display Add User Form', async ({ page }) => {
    await expect(
        page.getByRole('heading', { name: 'Add New User' })
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Enter Your Name')
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Enter Your Phone')
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Add User' })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Cancel' })
    ).toBeVisible();
});

// // 2. Check Role Options
// test('Display Admin and Manager Role Options', async ({ page }) => {
//     const roleSelect = page.locator('select');

//     await expect(roleSelect.locator('option')).toHaveCount(3);

//     await expect(
//         roleSelect.locator('option[value="Manager"]')
//     ).toHaveText('Manager');

//     await expect(
//         roleSelect.locator('option[value="Admin"]')
//     ).toHaveText('Admin');
// });

// // 3. Validate Empty Role
// test('Show Error When Role Is Not Selected', async ({ page }) => {
//     await page.getByRole('button', { name: 'Add User' }).click();

//     await expect(
//         page.getByRole('alert')
//     ).toHaveText('Please select Admin or Manager role.');
// });

// // 4. Select Manager Role
// test('Select Manager Role', async ({ page }) => {
//     await page.locator('select').selectOption('Manager');

//     await expect(page.locator('select')).toHaveValue('Manager');
// });

// // 5. Select Admin Role
// test('Select Admin Role', async ({ page }) => {
//     await page.locator('select').selectOption('Admin');

//     await expect(page.locator('select')).toHaveValue('Admin');
// });

// // 6. Successfully Add User
// test('Add New Manager Successfully', async ({ page }) => {
//     let requestBody;

//     await page.route('**/users', async route => {
//         if (route.request().method() === 'POST') {
//             requestBody = route.request().postDataJSON();

//             await route.fulfill({
//                 status: 201,
//                 contentType: 'application/json',
//                 body: JSON.stringify({
//                     user_id: 10,
//                     ...requestBody
//                 })
//             });
//         } else {
//             await route.continue();
//         }
//     });

//     await page.getByPlaceholder('Enter Your Name')
//         .fill('Test Manager');

    
//     await page.locator('input[type="email"]')
//         .fill('manager@example.com');

    
//     await page.locator('input[type="password"]')
//         .fill('Test@12345');

//     await page.getByPlaceholder('Enter Your Phone')
//         .fill('0771234567');

//     await page.locator('select').selectOption('Manager');

//     await page.getByRole('button', { name: 'Add User' }).click();

//     await expect(page).toHaveURL(/\/user-list$/);

//     expect(requestBody).toMatchObject({
//         name: 'Test Manager',
//         email: 'manager@example.com',
//         phone: '0771234567',
//         role: 'Manager'
//     });

//     expect(requestBody.password).toBe('Test@12345');
// });


// test('Display Error When User Creation Fails', async ({ page }) => {
//     await page.route('**/users', async route => {
//         if (route.request().method() === 'POST') {
//             await route.fulfill({
//                 status: 400,
//                 contentType: 'application/json',
//                 body: JSON.stringify({
//                     message: 'Email already exists'
//                 })
//             });
//         } else {
//             await route.continue();
//         }
//     });

//     await page.getByPlaceholder('Enter Your Name')
//         .fill('Test User');

//     await page.locator('input[type="email"]')
//         .fill('existing@example.com');

//     await page.locator('input[type="password"]')
//         .fill('Test@12345');

//     await page.getByPlaceholder('Enter Your Phone')
//         .fill('0771234567');

//     await page.locator('select').selectOption('Admin');

//     await page.getByRole('button', { name: 'Add User' }).click();

//     await expect(
//         page.getByRole('alert')
//     ).toHaveText('Email already exists');

//     await expect(page).toHaveURL(/\/add-user$/);
// });

// // 8. Cancel Navigation
// test('Navigate to User List When Cancel Is Clicked', async ({ page }) => {
//     await page.getByRole('button', { name: 'Cancel' }).click();

//     await expect(page).toHaveURL(/\/user-list$/);
// });
