// import { test, expect } from '@playwright/test';
// import { writeBookDetails } from '../utils/fileWriter';


// test('DemoQA Book Store UI Assignment', async ({ page }) => {

//     // ⏱ Increase test timeout to 60 seconds
//   test.setTimeout(60_000);

//   // ⏱ Increase page navigation timeout
//   page.setDefaultNavigationTimeout(60_000);
//   page.setDefaultTimeout(60_000);

//   // 1. Navigate to DemoQA
//   await page.goto('https://demoqa.com/', { waitUntil: 'domcontentloaded' });
//   // 1. Navigate to DemoQA
//   //await page.goto('https://demoqa.com/');

//   // 2. Navigate to Book Store Application
//   await page.click('text=Book Store Application');

//   // 3. Click Login
//   await page.click('text=Login');

//   // 4. Login using manually created user
//   const username = 'Usha@13';   // 🔹 replace
//   const password = 'Usha@2001';   // 🔹 replace

//   await page.fill('#userName', username);
//   await page.fill('#password', password);
//   await page.click('#login');

//   // 5. Validate username and logout button
  
//   await page.waitForSelector('#userName-value', { timeout: 15000 });
//   await expect(page.locator('#userName-value')).toHaveText(username);
//   await expect(page.locator('button:has-text("Log out")')).toBeVisible();

//   // 6. Click on Book Store button
//   await page.click('text=Book Store');

//   // 7. Search for the book
//   const bookName = 'Learning JavaScript Design Patterns';
//   await page.fill('#searchBox', bookName);

//   // 8. Validate search result
//   const bookLink = page.locator(`a:text("${bookName}")`);
//   await expect(bookLink).toBeVisible();

//   // 9. Click book
//   await bookLink.click();

//   // 10. Capture book details
//   const title = await page.locator('#title-wrapper #userName-value').textContent();
//   const author = await page.locator('#author-wrapper #userName-value').textContent();
//   const publisher = await page.locator('#publisher-wrapper #userName-value').textContent();

//   // 11. Write details to file
//   writeBookDetails(title!, author!, publisher!);

//   // 12. Logout
//   await page.click('button:has-text("Log out")');

//   // 13. Validate logout
//   await expect(page.locator('#login')).toBeVisible();
// });
