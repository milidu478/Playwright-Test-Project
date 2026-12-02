const {test,expect} = require('@playwright/test');

test('Browser Context First Playwright Test', async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
});

test.only('Page Context First Playwright Test', async ({page})=>{

    const username = page.locator('#username');
    const password = page.locator('#password');
    const signInButton = page.locator('#signInBtn');

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const title = await page.title();
    console.log(title);
    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
    await username.fill('rahulshettyacadem');
    await password.fill('learning');
    await signInButton.click();
    const errorMessage = await page.locator("[style*='block']").textContent();
    console.log(errorMessage);
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

    await username.fill('');
    await password.fill('');
    await username.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');
    await signInButton.click();
    const cardTitles = page.locator('.card-body a');
    await expect(cardTitles).toHaveCount(4);
    const firstCardTitle = await cardTitles.first().textContent();
    console.log(firstCardTitle);
    const secondCardTitle = await cardTitles.nth(1).textContent();
    console.log(secondCardTitle);

});