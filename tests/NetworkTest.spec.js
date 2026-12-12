const {test,expect} = require('@playwright/test');
const {customtest} = require('./utils/fixtures.js');
const fackePayloadOrder = { data:[], message:"No Orders"};



customtest("Network interception test", async ({authenticatedPage})=>{


    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async route=>{
        const responce = await route.fetch();
        route.fulfill({responce, json :fackePayloadOrder});

     }
    );

    await authenticatedPage.locator('button[routerlink*="myorders"]').click();
    await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    await authenticatedPage.locator('.mt-4').textContent();
    console.log(await authenticatedPage.locator('.mt-4').textContent());

});