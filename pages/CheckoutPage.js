const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.summaryTotal = page.locator('[data-test="total-label"]');
  }

  async expectInformationStepLoaded() {
    await expect(this.title).toHaveText('Checkout: Your Information');
  }

  async fillCustomerInformation({ firstName, lastName, postalCode }) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continue() {
    await this.continueButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async expectOverviewStepLoaded() {
    await expect(this.title).toHaveText('Checkout: Overview');
  }

  async expectTotalVisible() {
    await expect(this.summaryTotal).toBeVisible();
    await expect(this.summaryTotal).toContainText('Total: $');
  }

  async finishCheckout() {
    await this.finishButton.click();
  }

  async expectErrorMessageContains(message) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(message);
  }
}

module.exports = { CheckoutPage };
