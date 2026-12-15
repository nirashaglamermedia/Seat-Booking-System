# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Invalid Password Validation
- Location: tests\login.spec.js:98:1

# Error details

```
Error: page.goto: NS_ERROR_CONNECTION_REFUSED
Call log:
  - navigating to "http://localhost:5173/login", waiting until "load"

```

# Test source

```ts
  1   | 
  2   | import { test, expect } from '@playwright/test';
  3   | 
  4   | test('Login Page UI Test', async ({ page }) => {
  5   |     await page.goto('http://localhost:5173/login');
  6   | 
  7   |     await expect(
  8   |         page.getByRole('heading', { name: 'Login' })
  9   |     ).toBeVisible();
  10  | 
  11  |     await expect(
  12  |         page.getByPlaceholder('Enter Your Email')
  13  |     ).toBeVisible();
  14  | 
  15  |     await expect(
  16  |         page.getByPlaceholder('Enter your password')
  17  |     ).toBeVisible();
  18  | 
  19  |     await expect(
  20  |         page.getByRole('button', { name: 'Login' })
  21  |     ).toBeVisible();
  22  | 
  23  |     await expect(
  24  |         page.getByRole('link', { name: 'Create Account' })
  25  |     ).toBeVisible();
  26  | 
  27  |     await expect(
  28  |         page.getByRole('link', { name: 'Back to Home' })
  29  |     ).toBeVisible();
  30  | });
  31  | 
  32  | test('Validation', async ({ page }) => {
  33  |     await page.goto('http://localhost:5173/login');
  34  | 
  35  |     await page.getByRole('button', {
  36  |         name: 'Login'
  37  |     }).click();
  38  | 
  39  |     const popup = page.getByRole('dialog');
  40  | 
  41  |     await expect(popup).toBeVisible();
  42  | 
  43  |     await expect(
  44  |         popup.getByText('Please enter your email and password.')
  45  |     ).toBeVisible();
  46  | 
  47  |     await expect(page).toHaveURL(/\/login$/);
  48  | });
  49  | 
  50  | test('Empty Email and Password Validation', async ({ page }) => {
  51  |     await page.goto('http://localhost:5173/login');
  52  | 
  53  |     await page.getByRole('button', {
  54  |         name: 'Login'
  55  |     }).click();
  56  | 
  57  |     const popup = page.getByRole('dialog');
  58  | 
  59  |     await expect(popup).toBeVisible();
  60  | 
  61  |     await expect(
  62  |         popup.getByText('Please enter your email and password.')
  63  |     ).toBeVisible();
  64  | 
  65  |     await popup.getByRole('button', {
  66  |         name: 'OK'
  67  |     }).click();
  68  | 
  69  |     await expect(popup).toBeHidden();
  70  | 
  71  |     await expect(page).toHaveURL(/\/login$/);
  72  | });
  73  | 
  74  | test('Invalid Email Validation', async ({ page }) => {
  75  |     await page.goto('http://localhost:5173/login');
  76  | 
  77  |     const email = page.getByPlaceholder('Enter Your Email');
  78  |     const password = page.getByPlaceholder('Enter your password');
  79  | 
  80  |     await email.fill('invalid-email');
  81  |     await password.fill('Han@1234');
  82  | 
  83  |     const emailIsValid = await email.evaluate(
  84  |         input => input.validity.valid
  85  |     );
  86  | 
  87  |     expect(emailIsValid).toBe(false);
  88  | 
  89  |     const passwordIsValid = await password.evaluate(
  90  |         input => input.validity.valid
  91  |     );
  92  | 
  93  |     expect(passwordIsValid).toBe(true);
  94  | 
  95  |     await expect(page).toHaveURL(/\/login$/);
  96  | });
  97  | 
  98  | test('Invalid Password Validation', async ({ page }) => {
> 99  |     await page.goto('http://localhost:5173/login');
      |                ^ Error: page.goto: NS_ERROR_CONNECTION_REFUSED
  100 | 
  101 |     const email = page.getByPlaceholder('Enter Your Email');
  102 |     const password = page.getByPlaceholder('Enter your password');
  103 | 
  104 |     await email.fill('hansi@gmail.com');
  105 |     await password.fill('Han@123');
  106 | 
  107 |     const emailIsValid = await email.evaluate(
  108 |         input => input.validity.valid
  109 |     );
  110 | 
  111 |     expect(emailIsValid).toBe(true);
  112 | 
  113 |     const passwordIsValid = await password.evaluate(
  114 |         input => input.validity.valid
  115 |     );
  116 | 
  117 |     expect(passwordIsValid).toBe(true);
  118 | 
  119 |     await page.getByRole('button', {
  120 |         name: 'Login'
  121 |     }).click();
  122 | 
  123 |     const popup = page.getByRole('dialog');
  124 | 
  125 |     await expect(popup).toBeVisible();
  126 | 
  127 |     await expect(
  128 |         popup.getByText('Invalid email or password.')
  129 |     ).toBeVisible();
  130 | 
  131 |     await popup.getByRole('button', {
  132 |         name: 'OK'
  133 |     }).click();
  134 | 
  135 |     await expect(popup).toBeHidden();
  136 | 
  137 |     await expect(page).toHaveURL(/\/login$/);
  138 | });
  139 | 
  140 | test('Valid Email and Password', async ({ page }) => {
  141 |     await page.goto('http://localhost:5173/login');
  142 | 
  143 |     await page.evaluate(() => {
  144 |         localStorage.setItem(
  145 |             'selectedSeats',
  146 |             JSON.stringify(['A1'])
  147 |         );
  148 |     });
  149 | 
  150 |     await page.reload();
  151 | 
  152 |     const email = page.getByPlaceholder('Enter Your Email');
  153 |     const password = page.getByPlaceholder('Enter your password');
  154 | 
  155 |     await email.fill('hansi@gmail.com');
  156 |     await password.fill('Han@1234');
  157 | 
  158 |     await expect(email).toHaveValue('hansi@gmail.com');
  159 | 
  160 |     const emailIsValid = await email.evaluate(
  161 |         input => input.validity.valid
  162 |     );
  163 | 
  164 |     expect(emailIsValid).toBe(true);
  165 | 
  166 |     const passwordIsValid = await password.evaluate(
  167 |         input => input.validity.valid
  168 |     );
  169 | 
  170 |     expect(passwordIsValid).toBe(true);
  171 | 
  172 |     await page.getByRole('button', {
  173 |         name: 'Login'
  174 |     }).click();
  175 | 
  176 |     await expect(page).toHaveURL(/\/booking$/);
  177 | 
  178 |     const token = await page.evaluate(() => {
  179 |         return localStorage.getItem('access_token');
  180 |     });
  181 | 
  182 |     expect(token).not.toBeNull();
  183 |     expect(token).not.toBe('');
  184 | 
  185 |     const user = await page.evaluate(() => {
  186 |         return localStorage.getItem('user');
  187 |     });
  188 | 
  189 |     expect(user).not.toBeNull();
  190 | 
  191 |     const userDetails = JSON.parse(user);
  192 | 
  193 |     expect(userDetails).toBeTruthy();
  194 |     expect(userDetails.role.toLowerCase()).toBe('user');
  195 | });
  196 | 
```