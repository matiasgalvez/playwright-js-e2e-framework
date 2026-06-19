const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  productName(name) {
    return this.page.getByText(name, { exact: true });
  }

  removeButton(productSlug) {
    return this.page.locator(`[data-test="remove-${productSlug}"]`);
  }

  async expectLoaded() {
    await expect(this.title).toHaveText('Your Cart');
  }

  async expectProductVisible(name) {
    await expect(this.productName(name)).toBeVisible();
  }

  async removeProduct(productSlug) {
    await this.removeButton(productSlug).click();
  }

  async expectCartEmpty() {
    await expect(this.cartItems).toHaveCount(0);
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
