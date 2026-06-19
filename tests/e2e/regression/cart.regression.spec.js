const { test } = require('@playwright/test');
const { LoginPage } = require('../../../pages/LoginPage');
const { InventoryPage } = require('../../../pages/InventoryPage');
const { CartPage } = require('../../../pages/CartPage');
const { users } = require('../../../test-data/users');

test.describe('Regression | Cart', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
    await inventoryPage.addProductToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
  });

  test('cart displays selected product information @regression', async ({ page }) => {
    const cartPage = new CartPage(page);

    await cartPage.expectLoaded();
    await cartPage.expectProductVisible('Sauce Labs Backpack');
  });

  test('user can remove a product from cart @regression', async ({ page }) => {
    const cartPage = new CartPage(page);

    await cartPage.expectLoaded();
    await cartPage.removeProduct('sauce-labs-backpack');

    await cartPage.expectCartEmpty();
  });

  test('user can continue shopping from cart page @regression', async ({ page }) => {
    const cartPage = new CartPage(page);
    const inventoryPage = new InventoryPage(page);

    await cartPage.expectLoaded();
    await cartPage.continueShopping();

    await inventoryPage.expectLoaded();
  });
});
