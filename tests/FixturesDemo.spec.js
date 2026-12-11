const {test,expect} = require('@playwright/test');
const {customtest} = require('../utils/fixtures.js');

customtest('Fixture Demo Test', async ({authenticatedPage,createOrder})=>{
    await authenticatedPage.goto('https://rahulshettyacademy.com/client/');
    await authenticatedPage.locator('button[routerlink*="myorders"]').click();
    await authenticatedPage.locator('tbody tr').first().waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();

});