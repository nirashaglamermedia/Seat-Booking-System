# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin\adduser.spec.js >> Display Add User Form
- Location: tests\admin\adduser.spec.js:10:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Add New User' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Add New User' }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Add New User' })

```

```yaml
- text: NJCinema
- button " Admin"
- heading "Welcome to Cinema Seat Booking" [level=1]
- paragraph: Book your favourite movies easily.
- heading "Offers For You" [level=2]
- text: 
- heading "3rd Seat Discount" [level=6]
- text: Buy 2 seats and get 50% OFF on your 3rd seat. 
- heading "Coupon Code Discount" [level=6]
- text: Apply a valid coupon code and enjoy 10% OFF. 
- heading "Cinema Club Membership" [level=6]
- text: Cinema Club members receive an exclusive 5% OFF.
- heading "Now Showing" [level=2]
- img "Terminator"
- text:  120 minutes Terminator The Terminator, a cyborg assassin from the future, attempts to find and kill Sarah Connor, a waitress who is destined to give birth to a man who will save humankind from extinction.
- button "Book Now"
- img "Batman"
- text:  150 minutes Batman Batman is a superhero who appears in American comic books published by DC Comics. Batman was created by writer Bill Finger and artist Bob Kane, and debuted in the 27th issue of the comic book Detective Comics on March 30, 1939.
- button "Book Now"
- img "Superman"
- text: " 130 minutes Superman The 2025 Film: Directed by James Gunn, the superhero film Superman stars David Corenswet as Clark Kent/Superman, alongside Rachel Brosnahan as Lois Lane and Nicholas Hoult as Lex Luthor. The film serves as the opening project for the new DC Universe (DCU)."
- button "Book Now"
- img "Avatar"
- text:  160 minutes Avatar Avatar is a 2009 epic science fiction film written and directed by James Cameron. It features an ensemble cast including Sam Worthington, Zoe Saldaña, Stephen Lang, Michelle Rodriguez, and Sigourney Weaver. It is the first installment in the Avatar film series.
- button "Book Now"
- img "Spider man brand new day"
- text:  160 minutes Spider man brand new day It's a brand-new day for Peter Parker. Fighting crime full-time as Spider-Man in a world that doesn't remember him-and the pressure of seeing his old friends move on without him-sparks a change in Peter he may not have the power to control.
- button "Book Now"
- img "Harry potter and the order of the phoenix"
- text:  140 minutes Harry potter and the order of the phoenix Harry Potter and Dumbledore's warning about the return of Lord Voldemort is not heeded by the wizard authorities who, in turn, look to undermine Dumbledore's authority at Hogwarts and discredit Harry.
- button "Book Now"
- img "Jurassic World Rebirth"
- text:  135 minutes Jurassic World Rebirth Zora Bennett leads a team of skilled operatives to the most dangerous place on Earth, an island research facility for the original Jurassic Park. Their mission is to secure genetic material from dinosaurs whose DNA can provide life-saving benefits to mankind. As the top-secret expedition becomes more and more risky, they soon make a sinister, shocking discovery that's been hidden from the world for decades.
- button "Book Now"
- heading "Why Choose Us?" [level=2]
- text: 
- heading "Easy Booking" [level=5]
- paragraph: Book your movie tickets online easily.
- text: 
- heading "Seat Selection & Discounts" [level=5]
- paragraph: Select your preferred seats and enjoy special discounts.
- text: 
- heading "Flexible Scheduling" [level=5]
- paragraph: Choose a suitable date and showtime.
```

# Test source

```ts
  1   | 
  2   | import { test, expect } from '@playwright/test';
  3   | 
  4   | test.beforeEach(async ({ page }) => {
  5   |     
  6   |     await page.goto('http://localhost:5173/add-user');
  7   | });
  8   | 
  9   | // 1. Display Add User Form
  10  | test('Display Add User Form', async ({ page }) => {
  11  |     await expect(
  12  |         page.getByRole('heading', { name: 'Add New User' })
> 13  |     ).toBeVisible();
      |       ^ Error: expect(locator).toBeVisible() failed
  14  | 
  15  |     await expect(
  16  |         page.getByPlaceholder('Enter Your Name')
  17  |     ).toBeVisible();
  18  | 
  19  |     await expect(
  20  |         page.getByPlaceholder('Enter Your Phone')
  21  |     ).toBeVisible();
  22  | 
  23  |     await expect(
  24  |         page.getByRole('button', { name: 'Add User' })
  25  |     ).toBeVisible();
  26  | 
  27  |     await expect(
  28  |         page.getByRole('button', { name: 'Cancel' })
  29  |     ).toBeVisible();
  30  | });
  31  | 
  32  | // // 2. Check Role Options
  33  | // test('Display Admin and Manager Role Options', async ({ page }) => {
  34  | //     const roleSelect = page.locator('select');
  35  | 
  36  | //     await expect(roleSelect.locator('option')).toHaveCount(3);
  37  | 
  38  | //     await expect(
  39  | //         roleSelect.locator('option[value="Manager"]')
  40  | //     ).toHaveText('Manager');
  41  | 
  42  | //     await expect(
  43  | //         roleSelect.locator('option[value="Admin"]')
  44  | //     ).toHaveText('Admin');
  45  | // });
  46  | 
  47  | // // 3. Validate Empty Role
  48  | // test('Show Error When Role Is Not Selected', async ({ page }) => {
  49  | //     await page.getByRole('button', { name: 'Add User' }).click();
  50  | 
  51  | //     await expect(
  52  | //         page.getByRole('alert')
  53  | //     ).toHaveText('Please select Admin or Manager role.');
  54  | // });
  55  | 
  56  | // // 4. Select Manager Role
  57  | // test('Select Manager Role', async ({ page }) => {
  58  | //     await page.locator('select').selectOption('Manager');
  59  | 
  60  | //     await expect(page.locator('select')).toHaveValue('Manager');
  61  | // });
  62  | 
  63  | // // 5. Select Admin Role
  64  | // test('Select Admin Role', async ({ page }) => {
  65  | //     await page.locator('select').selectOption('Admin');
  66  | 
  67  | //     await expect(page.locator('select')).toHaveValue('Admin');
  68  | // });
  69  | 
  70  | // // 6. Successfully Add User
  71  | // test('Add New Manager Successfully', async ({ page }) => {
  72  | //     let requestBody;
  73  | 
  74  | //     await page.route('**/users', async route => {
  75  | //         if (route.request().method() === 'POST') {
  76  | //             requestBody = route.request().postDataJSON();
  77  | 
  78  | //             await route.fulfill({
  79  | //                 status: 201,
  80  | //                 contentType: 'application/json',
  81  | //                 body: JSON.stringify({
  82  | //                     user_id: 10,
  83  | //                     ...requestBody
  84  | //                 })
  85  | //             });
  86  | //         } else {
  87  | //             await route.continue();
  88  | //         }
  89  | //     });
  90  | 
  91  | //     await page.getByPlaceholder('Enter Your Name')
  92  | //         .fill('Test Manager');
  93  | 
  94  |     
  95  | //     await page.locator('input[type="email"]')
  96  | //         .fill('manager@example.com');
  97  | 
  98  |     
  99  | //     await page.locator('input[type="password"]')
  100 | //         .fill('Test@12345');
  101 | 
  102 | //     await page.getByPlaceholder('Enter Your Phone')
  103 | //         .fill('0771234567');
  104 | 
  105 | //     await page.locator('select').selectOption('Manager');
  106 | 
  107 | //     await page.getByRole('button', { name: 'Add User' }).click();
  108 | 
  109 | //     await expect(page).toHaveURL(/\/user-list$/);
  110 | 
  111 | //     expect(requestBody).toMatchObject({
  112 | //         name: 'Test Manager',
  113 | //         email: 'manager@example.com',
```