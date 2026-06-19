const { test } = require('@playwright/test');
const { LoginPage } = require('../../../pages/LoginPage');
const { users } = require('../../../test-data/users');

test.describe('Regression | Login', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test('invalid credentials display authentication error @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(users.invalid.username, users.invalid.password);

    await loginPage.expectErrorMessageContains('Username and password do not match');
  });

  test('locked out user cannot log in @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await loginPage.expectErrorMessageContains('Sorry, this user has been locked out');
  });

  test('empty username displays required field error @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('', users.standard.password);

    await loginPage.expectErrorMessageContains('Username is required');
  });

  test('empty password displays required field error @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(users.standard.username, '');

    await loginPage.expectErrorMessageContains('Password is required');
  });
});
