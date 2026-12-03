const {test,expect} = require('@playwright/test');


test('Page Context First Playwright Test', async ({page})=>{

    const products = page.locator('.card-body');

    await page.goto('https://rahulshettyacademy.com/client/');
    await page.locator('#userEmail').fill('milidu478@gmail.com');
    await page.locator('#userPassword').fill('Pass@123');
    await page.locator('#login').click();
    //await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').last().waitFor();
    const allTitles = await page.locator('.card-body b').allTextContents();
    console.log(allTitles);
    
    const count = await products.count();
    for(let i=0;i<count;i++){
        if(await products.nth(i).locator('b').textContent() === 'adidas original'){
            await products.nth(i).locator('text= Add To Cart').click();
            break;
        }
    }

});