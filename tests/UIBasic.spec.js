const {test,expect} = require('@playwright/test');

test('Browser Context First Playwright Test', async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
});

test.only('Page Context First Playwright Test', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const title = await page.title();
    console.log(title);
    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
});