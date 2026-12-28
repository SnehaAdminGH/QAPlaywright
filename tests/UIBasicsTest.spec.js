const {test, expect} = require('@playwright/test'); // import test module

test('Context playwright test',async function({browser}) // ({browser})=>
{
 //playwright code
 const context = await browser.newContext();
 const page = await context.newPage();

 await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

 const userName = page.locator("#username");
 const passWord = page.locator("[type='password']");
 const signIN = page.locator("[type='submit']");
 const TitleName = await page.title();
 const cardTitles = page.locator(".card-body a");
 console.log(TitleName);
 await expect(page).toHaveTitle(TitleName);

 await userName.type("rahulshetty");
 await passWord.type("Learning");
 await signIN.click();

 //console.log(await page.locator("[style*='block']").textContent());
 console.log(await page.locator(".alert").textContent());

 await expect(page.locator("[style*='block']")).toContainText("Incorrect");

//remove the filled value
 await userName.fill("");
 await userName.type("rahulshettyacademy");
 await passWord.fill("");
 await passWord.type("Learning@830$3mK2");
 await signIN.click();

 console.log(await cardTitles.first().textContent());
 console.log(await cardTitles.nth(1).textContent());
 const AllTitles = await cardTitles.allTextContents();
 console.log(AllTitles);

});

test('page playwright test',async ({page}) =>
{
 await page.goto("https://google.com");
 console.log(await page.title());           //printing in output,get tittle
 await expect(page).toHaveTitle("Google");   //assertions
});

//(to run only single test case and skip remaining all the test cases
// test .only('page playwright test',async ({page}) =>
// {
//  await page.goto("https://google.com");
// });
