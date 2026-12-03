const {test,expect} = require('@playwright/test');

test('Browser Context First Playwright Test', async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
});

test('Page Context First Playwright Test', async ({page})=>{

    const username = page.locator('#username');
    const password = page.locator('#password');
    const signInButton = page.locator('#signInBtn');
    const cardTitles = page.locator('.card-body a');
    const firstCardTitle = cardTitles.first().textContent();
    const secondCardTitle = cardTitles.nth(1).textContent();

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
    await expect(cardTitles).toHaveCount(4);
    console.log(await firstCardTitle);
    console.log(await secondCardTitle);
    console.log(await cardTitles.allTextContents());

});

test('UI Control Test', async ({page})=>{

    const username = page.locator('#username');
    const password = page.locator('#password');
    const signInButton = page.locator('#signInBtn');
    const documentLink = page.locator("[href*='documents-request']");
    const dropdown = page.locator('select.form-control');

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await dropdown.selectOption('Student');
    await page.locator('.customradio').last().click();
    await page.locator('#okayBtn').click();
    console.log(await page.locator('.customradio').last().isChecked());
    await expect(page.locator('.customradio').last()).toBeChecked();
    await page.locator('#terms').click();
    await expect(page.locator('#terms')).toBeChecked();
    await page.locator('#terms').uncheck();
    expect (await page.locator('#terms').isChecked()).toBeFalsy();
    await expect(documentLink).toHaveAttribute('class','blinkingText');
});

test.only('Child Window Test', async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    const documentLink = page.locator("[href*='documents-request']");
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click()
    ]);

    const text = await newPage.locator('.red').textContent();
    const arrayText = text.split('@');
    const domain = arrayText[1].split(' ')[0];
    console.log(text);
    console.log(domain);
    await page.locator('#username').fill(domain);
    console.log(await page.locator('#username').inputValue());
    await page.pause();

});