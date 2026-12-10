const {test,expect,request} = require('@playwright/test');

const loginPayload = {userEmail:"milidu478@gmail.com", userPassword:"Pass@123"};


test.beforeAll(async()=>{
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',{
        data: loginPayload
    });
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    const token = loginResponseJson.token;

});

test.beforeEach(async()=>{
    console.log("Before Each Test");
});




test('Page Context First Playwright Test', async ({page})=>{

    const products = page.locator('.card-body');
    const email = 'milidu478@gmail.com';

    await page.goto('https://rahulshettyacademy.com/client/');
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill('Pass@123');
    await page.locator('#login').click();
    //await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').last().waitFor();
    const allTitles = await page.locator('.card-body b').allTextContents();
    console.log(allTitles);

    const count = await products.count();
    for(let i=0;i<count;i++){
        if(await products.nth(i).locator('b').textContent() === 'ZARA COAT 3'){
            await products.nth(i).locator('text= Add To Cart').click();
            break;
        }
    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator('div li').first().waitFor();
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