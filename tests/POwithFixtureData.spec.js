const { test, expect } = require('@playwright/test');
const { POManager } = require("../PageObjects/POmanager");
const {customtest} = require("../utils/TestDataAsFixture");

const dataset = JSON.parse(JSON.stringify(require("../utils/ClientAppPOTestData.json")));

test('ClientApp Test all context', async ({ page }) => {

    const username = dataset.username;
    const password = dataset.password;
    const productName = dataset.productName;

    // Create PO Manager object
    const poManager = new POManager(page);

    // Login Page
    const loginPage = poManager.getLoginPage();

    await loginPage.goTo();

    await loginPage.validLogin(username, password);


    // Dashboard Page
    const dashboardPage = poManager.getDashboardPage();

    await dashboardPage.searchProductAddCart(productName);

    await dashboardPage.navigateToCart();


    // Cart Page
    const cartPage = poManager.getCartPage();

    await cartPage.VerifyProductIsDisplayed(productName);

    await cartPage.Checkout();


    // Orders Review Page
    const ordersReviewPage = poManager.getOrdersReviewPage();

    await ordersReviewPage.searchCountryAndSelect(
        "ind",
        dataset.country
    );

    await ordersReviewPage.VerifyEmailId(username);

    const orderId = await ordersReviewPage.SubmitAndGetOrderId();

    console.log("Order ID:", orderId);


    // Dashboard Page - Navigate to Orders
    await dashboardPage.navigateToOrders();


    // Orders History Page
    const ordersHistoryPage = poManager.getOrdersHistoryPage();

    await ordersHistoryPage.searchOrderAndSelect(orderId);

    const orderIdDetails = await ordersHistoryPage.getOrderId();

    expect(orderId.includes(orderIdDetails)).toBeTruthy();

});
customtest('ClientApp Test all context1', async ({ page, testDataForOrder }) => {

    const username = testDataForOrder.username;
    const password = testDataForOrder.password;
    const productName = testDataForOrder.productName;

    // Create PO Manager object
    const poManager = new POManager(page);

    // Login Page
    const loginPage = poManager.getLoginPage();

    await loginPage.goTo();

    await loginPage.validLogin(username, password);


    // Dashboard Page
    const dashboardPage = poManager.getDashboardPage();

    // await dashboardPage.searchProductAddCart(productName);

   


});