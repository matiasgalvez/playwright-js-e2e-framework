# CI/CD Integration Strategy

## Objective

The CI/CD pipeline provides fast feedback on pull requests and broader regression confidence on main branch changes.

## GitHub Actions Workflow

Workflow file:

```text
.github/workflows/playwright.yml
```

## Pipeline Events

The pipeline runs on:

- Pull requests to main
- Pushes to main
- Manual workflow dispatch
- Scheduled weekday regression runs

## Smoke Job

The smoke job runs on pull requests and main branch updates.

Purpose:

- Fast release-blocker detection
- Validate login and checkout critical paths
- Provide quick feedback during code review

## Regression Job

The regression job runs on main branch pushes, scheduled runs and manual execution.

Purpose:

- Validate broader user flows
- Run cross-browser coverage
- Catch regressions outside the PR smoke suite

## Browser Matrix

Regression tests run against:

- Chromium
- Firefox
- WebKit

## Artifacts

The workflow uploads:

- Playwright HTML report
- Test results folder
- Screenshots/videos/traces when available
- JUnit and JSON reports

## Quality Gate Philosophy

Smoke tests are good candidates for pull request quality gates because they are fast and business-critical.

Regression tests are better for scheduled or pre-release validation because they take longer and cover more scenarios.
