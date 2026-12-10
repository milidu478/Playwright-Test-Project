const {test,expect,request} = require('@playwright/test');

const loginPayload = {userEmail:"milidu478@gmail.com", userPassword:"Pass@123"};
const orderPayload = {orders:[{country:"India",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
let orderId;
let token;


test.beforeAll(async()=>{
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',{
        data: loginPayload
    });
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
    console.log(token);

    const createOrderResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',{
        data: orderPayload,
        headers:{
            'Authorization': token,
            'Content-Type': 'application/json'
        }
    });

    const createOrderResponseJson = await createOrderResponse.json();
    expect(createOrderResponse.ok()).toBeTruthy();
    console.log(createOrderResponseJson);
    orderId = createOrderResponseJson.orders[0];

});

test.beforeEach(async()=>{
    console.log("Before Each Test");
});




test('Page Context First Playwright Test', async ({page})=>{

    await page.addInitScript(value=>{{
        window.localStorage.setItem('token',value);
    }}, token);

    await page.goto('https://rahulshettyacademy.com/client/');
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