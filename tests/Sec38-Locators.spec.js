const {test, expect} = require('@playwright/test'); // import test module
const { TIMEOUT } = require('node:dns');
const { config } = require('node:process');

test('Locators',async ({page}) => 
{ 
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").click();   //await page.getByLabel("Employed").check(); only check box and radio elemet will click
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name:'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    //by default wait for expect is 5 sec , we can provide more wait using timeout: 10_000
    await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 10_000});
    await page.getByRole("link",{name : "Shop"}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
});
test('Timeout at tC level',async ({page}) => 
{ 
    test.setTimeout(6000);
    const ModifiedExcpect = expect.configure({ timeout : 9000});

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").click();   //await page.getByLabel("Employed").check(); only check box and radio elemet will click
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name:'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    //by default wait for expect is 5 sec , we can provide more wait using timeout: 10_000
    await ModifiedExcpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();


    await page.getByRole("link",{name : "Shop"}).click();
    await ModifiedExcpect(page.locator(".my-4").first()).toHaveText("Shop Name");

    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
});
