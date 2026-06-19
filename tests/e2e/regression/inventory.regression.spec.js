const { test } = require('@playwright/test');
const { LoginPage } = require('../../../pages/LoginPage');
const { InventoryPage } = require('../../../pages/InventoryPage');
const { users } = require('../../../test-data/users');

test.describe('Regression | Inventory', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('products can be sorted by price low to high @regression', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortBy('lohi');

    await inventoryPage.expectPricesSortedAscending();
  });

  test('products can be sorted by price high to low @regression', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortBy('hilo');

    await inventoryPage.expectPricesSortedDescending();
  });

  test('user can add and remove a product from inventory page @regression', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addProductToCart('sauce-labs-backpack');
    await inventoryPage.expectCartBadgeCount(1);

    await inventoryPage.removeProductFromInventory('sauce-labs-backpack');
  });
});
