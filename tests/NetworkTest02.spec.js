const {test,expect} = require('@playwright/test');
const {customtest} = require('./utils/fixtures.js');


customtest ('Security test request interception', async ({authenticatedPage})=>{


    await authenticatedPage.locator('button[routerlink*="myorders"]').click();
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    async route=> route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/fetch-orders-details/629e1f7d3c8b2f1a0c9e6f5e"}));

    await authenticatedPage.locator("button:has-text('View')").first().click();

    await expect(authenticatedPage.getByText(/you are not authorize to view this order/i)).toBeVisible();



});