const {test,expect,request} = require('@playwright/test');
const {customtest} = require('./utils/fixtures.js');

test.beforeEach(async()=>{
    console.log("Before Each Test");
});

customtest('Page Context First Playwright Test', async ({page,createOrder,testDataForOrder})=>{

    await page.addInitScript(value=>{{
        window.localStorage.setItem('token',value);
    }}, createOrder.token);

    await page.goto('https://rahulshettyacademy.com/client/');
    await page.locator('button[routerlink*="myorders"]').click();
    await page.locator('tbody tr').first().waitFor();
    await page.locator('tbody tr').filter({hasText:createOrder.orderId}).getByRole('button', {name: 'View'}).click();
    const orderDetailsPage =await page.locator('.col-text').textContent();
    expect(createOrder.orderId.includes(orderDetailsPage)).toBeTruthy();
    await page.pause();
});