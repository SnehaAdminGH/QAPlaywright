const {test, expect} = require('@playwright/test'); // import test module
const { promiseHooks } = require('node:v8');

test('Dropdown,checkbox,radio button actions',async ({page}) =>
{
 await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
 const userName = page.locator("#username");
 const passWord = page.locator("[type='password']");
 const signIN = page.locator("[type='submit']");
 const radioButton = page.locator("[value='user']");         
 //await page.locator(".radiotextsty").last();
 //await page.locator(".radiotextsty").nth(1);
 const selectdropdown = page.locator("select.form-control");

 await userName.type("rahulshettyacademy");
 await passWord.type("Learning@830$3mK2");
 await radioButton.click();
          
 console.log(await radioButton.isChecked());                 //method to check checked or not
 await expect(radioButton).toBeChecked();                           //assertion

 await page.locator("#okayBtn").click();
 
 await selectdropdown.selectOption("consult");
 await page.locator("#terms").click();
 await expect(page.locator("#terms")).toBeChecked();
 await page.locator("#terms").uncheck();
 //for uncheck we dont have assertion but there is another way to check it is unchecked
 expect(await page.locator("#terms").isChecked()).toBeFalsy();
 await page.locator("#terms").click();

 const DocumentLink = page.locator("[href*='documents-request']");
 await expect(DocumentLink).toHaveAttribute("class","blinkingText");
 //await signIN.click();
 await page.pause();
});

test('child window Handling',async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const DocumentLink = page.locator("[href*='documents-request']");
    
    const [newPage] = await Promise.all([
    context.waitForEvent('page'),     //listen is there any new page is opening 
    DocumentLink.click(),
    ])
    const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").type(domain);
    console.log(await page.locator("#username").inputValue());  //will provide the value what we have provide 
});
