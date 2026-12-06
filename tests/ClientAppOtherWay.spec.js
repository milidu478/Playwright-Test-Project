const {test,expect} = require('@playwright/test');


test('Page Context First Playwright Test', async ({page})=>{

    const products = page.locator('.card-body');
    const email = 'milidu478@gmail.com';

    await page.goto('https://rahulshettyacademy.com/client/');
    await page.getByPlaceholder('email@example.com').fill(email);
    await page.getByPlaceholder('enter your passsword').fill('Pass@123');
    await page.getByRole('button', { name: 'Login' }).click();


    //await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').last().waitFor();

    await page.locator('.card-body').filter({ hasText: 'ZARA COAT 3' }).getByRole('button', { name: ' Add To Cart' }).click();

    await page.getByRole('listitem').getByRole('button', { name: 'Cart' }).click();

    await page.locator('div li').first().waitFor();

    await expect(page.getByText('ZARA COAT 3')).toBeVisible();

    await page.getByRole('button', { name: 'Checkout' }).click();

    await page.getByPlaceholder('Select Country').pressSequentially('Ind',{delay: 100});

    await page.getByRole('button', { name: ' India' }).nth(1).click();

    await expect(page.locator('.user__name [type="text"]').first()).toHaveText(email);

    await page.getByText('Place Order').click();

    await expect(page.getByText(' Thankyou for the order. ')).toBeVisible();


});