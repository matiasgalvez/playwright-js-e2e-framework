const { test } = require('@playwright/test');
const { LoginPage } = require('../../../pages/LoginPage');
const { InventoryPage } = require('../../../pages/InventoryPage');
const { CartPage } = require('../../../pages/CartPage');
const { CheckoutPage } = require('../../../pages/CheckoutPage');
const { users } = require('../../../test-data/users');
const { checkoutCustomer } = require('../../../test-data/checkoutData');

test.describe('Regression | Checkout', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
    await inventoryPage.addProductToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
  });

  test('required first name validation is displayed @regression', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.expectInformationStepLoaded();
    await checkoutPage.continue();

    await checkoutPage.expectErrorMessageContains('First Name is required');
  });

  test('required last name validation is displayed @regression', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.expectInformationStepLoaded();
    await checkoutPage.firstNameInput.fill(checkoutCustomer.firstName);
    await checkoutPage.continue();

    await checkoutPage.expectErrorMessageContains('Last Name is required');
  });

  test('required postal code validation is displayed @regression', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.expectInformationStepLoaded();
    await checkoutPage.firstNameInput.fill(checkoutCustomer.firstName);
    await checkoutPage.lastNameInput.fill(checkoutCustomer.lastName);
    await checkoutPage.continue();

    await checkoutPage.expectErrorMessageContains('Postal Code is required');
  });

  test('checkout overview displays final total @regression', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.expectInformationStepLoaded();
    await checkoutPage.fillCustomerInformation(checkoutCustomer);
    await checkoutPage.continue();

    await checkoutPage.expectOverviewStepLoaded();
    await checkoutPage.expectTotalVisible();
  });
});
