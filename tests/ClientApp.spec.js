const {test,expect} = require('@playwright/test');


test.only('Page Context First Playwright Test', async ({page})=>{

    await page.goto('https://rahulshettyacademy.com/client/');
    await page.locator('#userEmail').fill('milidu478@gmail.com');
    await page.locator('#userPassword').fill('Pass@123');
    await page.locator('#login').click();
    //await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').last().waitFor();
    const allTitles = await page.locator('.card-body b').allTextContents();
    console.log(allTitles);

});