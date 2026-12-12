const {test,expect} = require('@playwright/test');

test("Popup Validation", async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    await page.locator("#show-textbox").click();
    await expect(page.locator("#displayed-text")).toBeVisible();

    page.on("dialog", dialog => dialog.accept());
    await page.locator("#confirmbtn").click();

    await page.locator("#mousehover").hover();

    const framePage = page.frameLocator("#courses-iframe");
    await framePage.locator("li a[href*='lifetime-access']:visible").click();
    const frameContent = await framePage.locator('.text h2').textContent();
    const courseName = frameContent.split(" ")[1];
    console.log(courseName);


    await page.goto("https://google.com/");
    await page.goBack();
    await page.goForward();
});


test("Screenshot & visual comparison", async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path:"displayed-text.png"});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path:"screenshot.png"});
    await expect(page.locator("#displayed-text")).toBeHidden();
});

test.only("Visual", async ({page})=>{
    await page.goto("https://google.com/");
    expect(await page.screenshot()).toMatchSnapshot("google-win32.png");
});
