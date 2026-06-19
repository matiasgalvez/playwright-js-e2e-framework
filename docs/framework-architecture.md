# Framework Architecture

## Purpose

This framework is designed to demonstrate a maintainable Playwright JavaScript E2E automation architecture.

It separates test scenarios, page interactions, reusable test data and environment configuration.

## Main Design Decisions

### Page Object Model

Page-specific locators and actions are stored in page classes under `/pages`.

Benefits:

- Reduces duplicated selectors.
- Keeps test files readable.
- Makes maintenance easier when UI changes.
- Supports reuse across smoke and regression suites.

### Test Data Layer

Reusable test data is stored under `/test-data`.

Examples:

- Users
- Checkout customer information
- Product data if the framework grows

### Environment Configuration

The framework uses environment variables to support different execution environments.

Examples:

- Local
- QA
- Staging
- CI

### Smoke and Regression Separation

Smoke tests validate critical release-blocking flows.

Regression tests provide broader coverage for negative scenarios, sorting, cart and checkout validation.

## Folder Responsibilities

| Folder | Responsibility |
|---|---|
| `pages/` | Page objects, locators and page actions |
| `tests/e2e/smoke/` | Critical smoke scenarios |
| `tests/e2e/regression/` | Broader regression scenarios |
| `test-data/` | Reusable test data |
| `utils/` | Utility functions |
| `docs/` | Framework documentation |
| `.github/workflows/` | CI/CD pipeline configuration |

## Good Practices

- Keep tests independent.
- Avoid hardcoded waits.
- Use stable selectors.
- Keep assertions clear and meaningful.
- Keep page objects focused on UI behavior.
- Keep test data separate from test logic.
- Use artifacts such as screenshots, videos and traces for debugging.
