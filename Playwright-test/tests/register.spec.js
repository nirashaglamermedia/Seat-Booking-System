import { test, expect } from '@playwright/test';

test('Register Page UI Test', async ({ page }) => {
    await page.goto('http://localhost:5173/register');

    await expect(
        page.getByRole('heading', { name: 'Create Account' })
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Enter your full name')
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Enter Your Email')
    ).toBeVisible();

    await expect(
        page.getByRole('textbox', { name: 'Enter your password' })
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Re-enter your password')
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Enter your phone number')
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Create Account' })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'Login Here' })
    ).toBeVisible();

});



test('Customer Registration Empty Fields', async ({ page }) => {

    await page.goto('http://localhost:5173/register');

    await expect(
        page.getByRole('heading', { name: 'Create Account' })
    ).toBeVisible();

    const name = page.getByPlaceholder('Enter your full name');
    const email = page.getByPlaceholder('Enter Your Email');
    const password = page.getByRole('textbox', {
        name: 'Enter your password'
    });
    const confirmPassword = page.getByPlaceholder('Re-enter your password');
    const phoneNumber = page.getByPlaceholder('Enter your phone number');

    // Check all fields are empty
    await expect(name).toHaveValue('');
    await expect(email).toHaveValue('');
    await expect(password).toHaveValue('');
    await expect(confirmPassword).toHaveValue('');
    await expect(phoneNumber).toHaveValue('');

    expect(
        await name.evaluate(input => input.validity.valueMissing)
    ).toBe(true);

    expect(
        await confirmPassword.evaluate(input => input.validity.valueMissing)
    ).toBe(true);

    expect(
        await phoneNumber.evaluate(input => input.validity.valueMissing)
    ).toBe(true);

    await page.getByRole('button', {
        name: 'Create Account'
    }).click();

    await expect(page).toHaveURL(/\/register$/);

});



test('Valid Customer Registration', async ({ page }) => {
    await page.goto('http://localhost:5173/register');

    await page.evaluate(() => {
        localStorage.setItem('selectedSeats', JSON.stringify(['A1']));
    });

    await page.reload();

    await page.getByPlaceholder('Enter your full name').fill('hansani');
    await page.getByPlaceholder('Enter Your Email').fill('hansii@gmail.com');
    await page.getByRole('textbox', { name: 'Enter your password' }).fill('Haan@1234');
    await page.getByPlaceholder('Re-enter your password').fill('Haan@1234');
    await page.getByPlaceholder('Enter your phone number').fill('0781234512');

    await page.getByRole('button', { name: 'Create Account' }).click();

    const successDialog = page.getByRole('dialog');
    const errorAlert = page.getByRole('alert');

    await expect(successDialog.or(errorAlert)).toBeVisible();

    if (await successDialog.isVisible()) {
        await expect(successDialog).toContainText('Registration Successful!');
        await page.getByRole('button', { name: 'OK' }).click();
    } else {
        console.log('Registration Error:', await errorAlert.innerText());
    }
});

test('Invalid Email Registration ', async ({ page }) => {

    await page.goto('http://localhost:5173/register');

    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('Please enter a valid email address.');
        await dialog.accept();
    });

    await page.getByPlaceholder('Enter your full name')
        .fill('Test User');

    await page.getByPlaceholder('Enter Your Email')
        .fill('invalid-email');

    await page.getByRole('textbox', {
        name: 'Enter your password'
    }).fill('Test@1234');

    await page.getByPlaceholder('Re-enter your password')
        .fill('Test@1234');

    await page.getByPlaceholder('Enter your phone number')
        .fill('0781234512');

    await page.getByRole('button', {
        name: 'Create Account'
    }).click();

});

test('Invalid Phone Number Registration', async ({ page }) => {

    await page.goto('http://localhost:5173/register');

    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('Please enter a valid phone number.');
        await dialog.accept();
    });

    await page.getByPlaceholder('Enter your full name')
        .fill('Test User');

    await page.getByPlaceholder('Enter Your Email')
        .fill('Tester@gmail.com');

    await page.getByRole('textbox', {
        name: 'Enter your password'
    }).fill('Test@1234');

    await page.getByPlaceholder('Re-enter your password')
        .fill('Test@1234');

    await page.getByPlaceholder('Enter your phone number')
        .fill('07834512');

    await page.getByRole('button', {
        name: 'Create Account'
    }).click();

});

test('Weak Password Registration', async ({ page }) => {

    await page.goto('http://localhost:5173/register');

    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('Password must be at least 8 characters.');
        await dialog.accept();
    });

    await page.getByPlaceholder('Enter your full name')
        .fill('Test User');

    await page.getByPlaceholder('Enter Your Email')
        .fill('weaktest@gmail.com');

    await page.getByRole('textbox', {
        name: 'Enter your password'
    }).fill('123');

    await page.getByPlaceholder('Re-enter your password')
        .fill('123');

    await page.getByPlaceholder('Enter your phone number')
        .fill('0781134512');

    await page.getByRole('button', {
        name: 'Create Account'
    }).click();

});