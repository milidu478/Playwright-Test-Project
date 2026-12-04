const {test,expect} = require('@playwright/test');

test('Playwright Special Locator', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').click();
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByPlaceholder('Password').fill('Hello');
    await page.getByRole('button', {name: 'Submit'}).click();
    await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
    await expect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible({timeout: 10000});
    await page.getByRole('link', {name: 'Shop'}).click();
    await page.locator("app-card").filter({hasText: 'Blackberry'}).getByRole('button', {name: 'Add'}).click();
});

test('Playwright Test Level Timeout', async ({page})=>{

    test.setTimeout(20000);
    const slowExpect = expect.configure({timeout: 10000});
    page.setDefaultTimeout(10000);

    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').click();
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByPlaceholder('Password').fill('Hello');
    await page.getByRole('button', {name: 'Submit'}).click();
    await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
    await slowExpect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible();


    await page.getByRole('link', {name: 'Shop'}).click({timeout: 10000});
    await slowExpect(page.locator(".my-4").first()).toHaveText('Blackberry');

    await page.locator("app-card").filter({hasText: 'Blackberry'}).getByRole('button', {name: 'Add'}).click();
});