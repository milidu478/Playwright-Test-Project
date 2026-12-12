const base = require('@playwright/test');
const {request} = require('@playwright/test');

exports.customtest = base.test.extend({
    
    authenticatedPage: async({browser},use)=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.locator('#userEmail').fill("milidu478@gmail.com");
    await page.locator('#userPassword').fill('Pass@123');
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await use(page);
    await page.close();
    },

    createOrder: async({},use)=>{
            const loginPayload = {userEmail:"milidu478@gmail.com", userPassword:"Pass@123"};
            const orderPayload = {orders:[{country:"India",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
            const apiContext = await request.newContext();
            const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',{
                data: loginPayload
            });
            const loginResponseJson = await loginResponse.json();
            const token = loginResponseJson.token;
            console.log(token);
        
            const createOrderResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',{
                data: orderPayload,
                headers:{
                    'Authorization': token,
                    'Content-Type': 'application/json'
                }
            });
        
            const createOrderResponseJson = await createOrderResponse.json();
            console.log(createOrderResponseJson);
            const orderId = createOrderResponseJson.orders[0];

         await use({token, orderId});
         await apiContext.dispose();
    },

    testDataForOrder:{
        productName : "adidas original",
        userEmail : "milidu478@gmail.com",
        userPassword : "Pass@123"
    }
});
