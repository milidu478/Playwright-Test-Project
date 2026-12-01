const {test} = require('@playwright/test');

test('Browser Context First Playwright Test', async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
});

test('Page Context First Playwright Test', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
});