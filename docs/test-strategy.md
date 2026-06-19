# E2E Test Strategy

## Application Under Test

Public demo application: SauceDemo.

This application is useful for portfolio automation because it includes common e-commerce flows:

- Login
- Product inventory
- Cart
- Checkout
- Order confirmation
- Negative validation scenarios

## Smoke Suite

The smoke suite focuses on the smallest set of tests that validate whether the application is usable after a change.

Smoke scenarios:

- Standard user can log in.
- Standard user can complete checkout.

These scenarios are designed to run on pull requests and before release.

## Regression Suite

The regression suite validates broader behavior and edge cases.

Regression areas:

- Invalid login
- Locked out user login
- Empty username/password validation
- Product sorting
- Add/remove product from inventory
- Cart product validation
- Checkout required field validation
- Checkout overview total validation

## Prioritization Criteria

Tests are prioritized based on:

- Business impact
- User frequency
- Regression risk
- Stability for automation
- Value as a CI/CD quality gate

## Why These Tests Are Automated

These flows are repeated often during regression cycles and represent critical user behavior.

Automating them reduces manual effort and increases release confidence.

## What Should Stay Manual or Exploratory

Not everything should be automated.

Good exploratory areas:

- Visual layout issues
- Unexpected browser behavior
- UX friction
- Accessibility observations
- Edge cases not worth maintaining as automated checks
