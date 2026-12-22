const {test,expect} = require('@playwright/test');
const {POManager} =require('../pageobjects/POManager');

test('Page Context First Playwright Test', async ({page})=>{
    const poManager =new POManager({page});
    const email = 'milidu478@gmail.com';
    const password = 'Pass@123';
    const loginPage = poManager.getLoginPage();
    const dashboardPage = poManager.getDashboardPage();

    await loginPage.goTo();
    await loginPage.validLogin(email,password);
    await dashboardPage.searchProduct();
    await dashboardPage.navigateToCart();

    
    const bool = await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
    expect(bool).toBeTruthy();

    await page.locator('text=Checkout').click();
    await page.locator("[placeholder*='Country']").pressSequentially('Ind',{delay: 100});
    const dropdown = page.locator('.ta-results');
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator('button').count();
    for(let i=0;i<optionsCount;i++){
        const text = await dropdown.locator('button').nth(i).textContent();
        if(text === ' India'){
            await dropdown.locator('button').nth(i).click();
            break;
        }
    }

    await expect(page.locator('.user__name [type="text"]').first()).toHaveText(email);
    await page.locator('.action__submit').click();
    await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log(orderId);

    await page.locator('button[routerlink*="myorders"]').click();
    await page.locator('tbody tr').first().waitFor();
    const rows = page.locator('tbody tr');
    const rowCount = await rows.count();

    for(let i=0;i<rowCount;i++){
        const rowOrderId = await rows.nth(i).locator('th').textContent();
        if(orderId.includes(rowOrderId)){
            await rows.nth(i).locator('button').first().click();
            break;
        }
    }

    const orderDetailsPage =await page.locator('.col-text').textContent();
    expect(orderId.includes(orderDetailsPage)).toBeTruthy();
    await page.pause();

});