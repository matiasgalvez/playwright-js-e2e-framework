# Playwright JavaScript E2E Framework

[![Playwright E2E Tests](https://github.com/matiasgalvez/playwright-js-e2e-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/matiasgalvez/playwright-js-e2e-framework/actions/workflows/playwright.yml)

A professional Playwright E2E automation framework using JavaScript, Page Object Model, environment configuration, reporting, smoke/regression tagging and GitHub Actions CI/CD integration.

The framework uses [SauceDemo](https://www.saucedemo.com) as a public demo e-commerce application because it supports common QA flows such as login, inventory, cart and checkout without requiring private credentials.

## Tech Stack

- Playwright Test
- JavaScript
- Page Object Model
- GitHub Actions
- HTML, JUnit and JSON reports
- dotenv environment configuration
- ESLint

## Covered Areas

- Smoke testing
- Regression testing
- Login validation
- Product inventory validation
- Cart validation
- Checkout validation
- Negative scenarios
- Cross-browser execution
- CI/CD quality gates

## Framework Structure

```text
playwright-js-e2e-framework/
├── .github/workflows/
│   └── playwright.yml
├── docs/
│   ├── ci-cd.md
│   ├── framework-architecture.md
│   ├── reporting.md
│   └── test-strategy.md
├── pages/
│   ├── BasePage.js
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   └── CheckoutCompletePage.js
├── test-data/
│   ├── checkoutData.js
│   └── users.js
├── tests/e2e/
│   ├── smoke/
│   └── regression/
├── utils/
│   └── env.js
├── .env.example
├── playwright.config.js
└── package.json
```

## Installation

```bash
npm install
npx playwright install --with-deps
```

Optional: create a local `.env` file from the example.

```bash
cp .env.example .env
```

## Run Tests

Run all tests:

```bash
npm test
```

Run smoke tests:

```bash
npm run test:smoke
```

Run regression tests:

```bash
npm run test:regression
```

Run one browser project:

```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

Run headed:

```bash
npm run test:headed
```

Run Playwright UI mode:

```bash
npm run test:ui
```

Open HTML report:

```bash
npm run report
```

## Environment Configuration

Default values are configured in `.env.example`.

```env
BASE_URL=https://www.saucedemo.com
STANDARD_USER=standard_user
LOCKED_OUT_USER=locked_out_user
PASSWORD=secret_sauce
HEADLESS=true
TRACE=retain-on-failure
```

The framework reads these values in `playwright.config.js` and `test-data/users.js`.

## Reporting

Configured reports:

- List reporter for terminal feedback
- HTML report for local and CI debugging
- JUnit report for CI integration
- JSON report for machine-readable results
- Screenshots only on failure
- Videos retained on failure
- Traces retained on failure

Reports are generated under:

```text
playwright-report/
test-results/
```

## CI/CD Strategy

GitHub Actions workflow includes:

- Smoke tests on pull requests
- Smoke tests on pushes to main
- Regression tests on pushes to main
- Scheduled weekday regression runs
- Manual workflow dispatch
- Cross-browser regression matrix
- HTML report artifact upload
- JUnit/JSON/test artifact upload

## Test Tags

Tests are tagged in the test title:

```js
test('standard user can log in successfully @smoke', async ({ page }) => {
  // test steps
});
```

Run by tag:

```bash
npx playwright test --grep @smoke
npx playwright test --grep @regression
```

## QA Best Practices Included

- Page Object Model architecture
- Stable selectors using `data-test`
- Clear separation between page actions and assertions
- Independent tests
- No hardcoded waits
- Environment-based configuration
- Smoke and regression separation
- Cross-browser support
- Failure artifacts for debugging
- CI/CD quality gates
- Documentation for framework architecture and test strategy

## Portfolio Value

This repository demonstrates my ability to build a modern Playwright framework from scratch using professional QA/SDET practices:

- Automation framework design
- E2E test strategy
- Maintainable page objects
- Test data management
- Reporting and debugging
- CI/CD integration
- Regression and smoke coverage planning
