/**
 * Test Case: End-to-end customer shopping flow
 *
 * Tags: @master @sanity @regression @web @end-to-end
 *
 * Steps:
 * 1) Register a customer, log out, and log back in
 * 2) Search for MacBook and open its product details
 * 3) Add the product to the cart and validate the item, quantity, and total
 */

const { test, expect } = require('../../fixtures/pageFixtures');
const { RandomDataUtil } = require('../../utils/dataGenerator');
const { Helper } = require('../../utils/helper');

test('End-to-end shopping flow @master @sanity @regression @web @e2e', async ({
    pageErrors,
    homePage,
    registerPage,
    accountCreatedPage,
    accountLogoutPage,
    loginPage,
    myAccountPage,
    searchResultsPage,
    productPage,
    cartPage,
}) => {
    const userData = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: `e2e-${Date.now()}-${RandomDataUtil.getUsername().replace(/[^a-z0-9]/gi, '')}@example.com`,
        telephone: RandomDataUtil.getPhoneNumber(),
        password: RandomDataUtil.getPassword(12),
    };
    const { productName, productQuantity, totalPrice } = Helper.getProductDetails();

    await test.step('1) Register a new customer', async () => {
        await homePage.clickRegister();
        await registerPage.registerCustomer(userData);
        await expect(accountCreatedPage.registrationSuccessHeading).toBeVisible();
    });

    await test.step('2) Log out of the new customer account', async () => {
        await accountCreatedPage.clickLogout();
        await expect(accountLogoutPage.logoutHeading).toBeVisible();
    });

    await test.step('3) Log back in with the new credentials', async () => {
        await accountLogoutPage.clickLogin();
        await loginPage.login(userData.email, userData.password);
        await expect(myAccountPage.accountHeading).toBeVisible();
    });

    await test.step('4) Search for the known product', async () => {
        await homePage.searchProduct(productName);
        await expect(searchResultsPage.resultsHeading).toBeVisible();
        expect(await searchResultsPage.isProductVisible(productName)).toBeTruthy();
    });

    await test.step('5) Open the product details page', async () => {
        await searchResultsPage.openProduct(productName);
        await expect(productPage.productHeading).toHaveText(productName);
        await expect(productPage.productPrice).toHaveText(totalPrice);
    });

    await test.step('6) Add the product to the cart', async () => {
        await productPage.quantityInput.fill(productQuantity);
        await productPage.addToCart();
        await expect(productPage.addToCartSuccessMessage).toContainText(
            `${productName} to your shopping cart`,
        );
    });

    await test.step('7) Verify the product and totals in the cart', async () => {
        await productPage.openShoppingCart();
        await expect(cartPage.cartHeading).toBeVisible();
        await expect(cartPage.getProductRow(productName)).toBeVisible();
        await expect(cartPage.getProductQuantity(productName)).toHaveValue(productQuantity);
        await expect(cartPage.getProductUnitPrice(productName)).toHaveText(totalPrice);
        await expect(cartPage.cartTotal).toHaveText(totalPrice);
    });

    await test.step('8) Confirm the journey completed without page errors', async () => {
        expect(pageErrors).toEqual([]);
    });

    console.log('✅ End-to-end shopping flow completed successfully.');
});
