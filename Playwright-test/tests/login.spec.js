
import { test, expect } from '@playwright/test';

test('Login Page UI Test', async ({ page }) => {
    await page.goto('http://localhost:5173/login');

    await expect(
        page.getByRole('heading', { name: 'Login' })
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Enter Your Email')
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Enter your password')
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Login' })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'Create Account' })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'Back to Home' })
    ).toBeVisible();
});

test('Validation', async ({ page }) => {
    await page.goto('http://localhost:5173/login');

    await page.getByRole('button', {
        name: 'Login'
    }).click();

    const popup = page.getByRole('dialog');

    await expect(popup).toBeVisible();

    await expect(
        popup.getByText('Please enter your email and password.')
    ).toBeVisible();

    await expect(page).toHaveURL(/\/login$/);
});

test('Empty Email and Password Popup', async ({ page }) => {

    await page.goto('http://localhost:5173/login');

    await page.getByRole('button', { name: 'Login' }).click();

    const popup = page.getByRole('dialog');

    await expect(popup).toBeVisible();

    await expect(popup).toContainText(
        'Please enter your email and password.'
    );

    await popup.getByRole('button', { name: 'OK' }).click();

    await expect(popup).toBeHidden();

    await expect(page).toHaveURL(/\/login$/);
});

test('Invalid Email Validation', async ({ page }) => {
    await page.goto('http://localhost:5173/login');

    const email = page.getByPlaceholder('Enter Your Email');
    const password = page.getByPlaceholder('Enter your password');

    await email.fill('invalid-email');
    await password.fill('Han@1234');

    const emailIsValid = await email.evaluate(
        input => input.validity.valid
    );

    expect(emailIsValid).toBe(false);

    const passwordIsValid = await password.evaluate(
        input => input.validity.valid
    );

    expect(passwordIsValid).toBe(true);

    await expect(page).toHaveURL(/\/login$/);
});

test('Invalid Password Validation', async ({ page }) => {
    await page.goto('http://localhost:5173/login');

    const email = page.getByPlaceholder('Enter Your Email');
    const password = page.getByPlaceholder('Enter your password');

    await email.fill('hansi@gmail.com');
    await password.fill('Han@123');

    const emailIsValid = await email.evaluate(
        input => input.validity.valid
    );

    expect(emailIsValid).toBe(true);

    const passwordIsValid = await password.evaluate(
        input => input.validity.valid
    );

    expect(passwordIsValid).toBe(true);

    await page.getByRole('button', {
        name: 'Login'
    }).click();

    const popup = page.getByRole('dialog');

    await expect(popup).toBeVisible();

    await expect(
        popup.getByText('Invalid email or password.')
    ).toBeVisible();

    await popup.getByRole('button', {
        name: 'OK'
    }).click();

    await expect(popup).toBeHidden();

    await expect(page).toHaveURL(/\/login$/);
});

test('Valid Email and Password', async ({ page }) => {
    await page.goto('http://localhost:5173/login');

    await page.evaluate(() => {
        localStorage.setItem(
            'selectedSeats',
            JSON.stringify(['A1'])
        );
    });

    await page.reload();

    const email = page.getByPlaceholder('Enter Your Email');
    const password = page.getByPlaceholder('Enter your password');

    await email.fill('hansi@gmail.com');
    await password.fill('Han@1234');

    await expect(email).toHaveValue('hansi@gmail.com');

    const emailIsValid = await email.evaluate(
        input => input.validity.valid
    );

    expect(emailIsValid).toBe(true);

    const passwordIsValid = await password.evaluate(
        input => input.validity.valid
    );

    expect(passwordIsValid).toBe(true);

    await page.getByRole('button', {
        name: 'Login'
    }).click();

    const popup = page.getByRole('dialog');

    await expect(popup).toBeVisible();

    await expect(
        popup.getByText('Login Successfully')
    ).toBeVisible();

    await popup.getByRole('button', {
        name: 'OK'
    }).click();

    await expect(popup).toBeHidden();

    await expect(page).toHaveURL(/\/booking$/);

    const token = await page.evaluate(() => {
        return localStorage.getItem('access_token');
    });

    expect(token).not.toBeNull();
    expect(token).not.toBe('');

    const user = await page.evaluate(() => {
        return localStorage.getItem('user');
    });

    expect(user).not.toBeNull();

    const userDetails = JSON.parse(user);

    expect(userDetails).toBeTruthy();
    expect(userDetails.role.toLowerCase()).toBe('user');
});
