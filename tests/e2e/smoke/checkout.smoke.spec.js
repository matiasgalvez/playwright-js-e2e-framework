const { test } = require('@playwright/test');
const { LoginPage } = require('../../../pages/LoginPage');
const { InventoryPage } = require('../../../pages/InventoryPage');
const { CartPage } = require('../../../pages/CartPage');
const { CheckoutPage } = require('../../../pages/CheckoutPage');
const { CheckoutCompletePage } = require('../../../pages/CheckoutCompletePage');
const { users } = require('../../../test-data/users');
const { checkoutCustomer } = require('../../../test-data/checkoutData');

test.describe('Smoke | Checkout', () => {
  test('standard user can complete checkout successfully @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const checkoutCompletePage = new CheckoutCompletePage(page);

    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();

    await inventoryPage.addProductToCart('sauce-labs-backpack');
    await inventoryPage.expectCartBadgeCount(1);
    await inventoryPage.openCart();

    await cartPage.expectLoaded();
    await cartPage.expectProductVisible('Sauce Labs Backpack');
    await cartPage.proceedToCheckout();

    await checkoutPage.expectInformationStepLoaded();
    await checkoutPage.fillCustomerInformation(checkoutCustomer);
    await checkoutPage.continue();

    await checkoutPage.expectOverviewStepLoaded();
    await checkoutPage.expectTotalVisible();
    await checkoutPage.finishCheckout();

    await checkoutCompletePage.expectOrderCompleted();
  });
});
