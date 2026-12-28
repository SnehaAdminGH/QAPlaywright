//const base = require('@playwright/test');
const { test: base, request, expect } = require('@playwright/test');
const loginPayLoad = {userEmail:"anshikaw@gmail.com",userPassword:"Learning@830$3mK3"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;
exports.customtest = base.extend(
{ 
    authenticatedPage : async({browser}, use)=>  //UI fixtures
    {
    const context = await browser.newContext({ignoreHTTPSErrors: true});
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client", {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });
    await page.locator("#userEmail").fill("rahulshettyw@gmail.com");
    await page.locator("#userPassword").fill("Learning@830$3mK3");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await use(page);
    }
,

 createOrder : async({}, use)=>   //creating using api call
    {
            //Login API
            const apiContext = await request.newContext({ignoreHTTPSErrors: true}); //creating instance 
            const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data:loginPayLoad
            })
            //200,201,
            expect(loginResponse.ok()).toBeTruthy();
            const loginResponseJson = await loginResponse.json();
            token = loginResponseJson.token;
            console.log(token);
            
            //Create Order API
            const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data : orderPayLoad,
                headers:{
                            'Authorization' :token,
                            'Content-Type'  : 'application/json'
                        },
            })
            const orderResponseJson = await orderResponse.json();
            console.log(orderResponseJson);
            orderId = orderResponseJson.orders[0];
            await use({token,orderId});
    }
}
);


