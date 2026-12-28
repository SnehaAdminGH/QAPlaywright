const { test, expect } = require('@playwright/test'); 

//test.describe.configure({mode:'parallel'});   //if we want run test parallely
//test.describe.configure({mode:'serial'}); --make sure previous test case passed if previous tc failed it will not execute remaining tc
test(" @web validate if element is hidden, displayed mode with Expect assertions",async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://www.google.com/");
    // await page. goBack();
    // await page.goForward();
    // await page.goBack();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    await page.locator("#confirmbtn").click();
    page.on('dialog', dialog => dialog.accept());
    await page.locator("#mousehover").hover();
    const framePage = page.frameLocator("#courses-iframe");
    await framePage.locator("li a[href$='lifetime-access']:visible").click();
    const textCheck = await framePage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);

});
//Screenshot
test("@ API Screenshot",async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://www.google.com/");
    // await page. goBack();
    // await page.goForward();
    // await page.goBack();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator('#displayed-text').screenshot({path : 'ElementSS.png'});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path : 'WholePageSS.png'});

    await expect(page.locator("#displayed-text")).toBeHidden();
});
test("Visual",async ({page}) =>
{
     await page.goto("https://flightware.com/");
     // expect(page.screenshot()).toMatchSnapshot('landing.png');
    //first it will fail bcz we dont have landing.png ss and create folder and create exclusive landing.png
    //2nd time it will pick exclusive png and compare snapshot
   
});
