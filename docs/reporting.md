# Reporting Strategy

## Reporters

The framework generates multiple report formats for different audiences.

## Local Debugging

### HTML Report

The HTML report provides a visual summary of test results.

Command:

```bash
npm run report
```

Generated folder:

```text
playwright-report/
```

## CI/CD Reporting

### JUnit Report

JUnit output is useful for CI systems that parse XML test results.

Generated file:

```text
test-results/junit-results.xml
```

### JSON Report

JSON output is useful for future dashboards, custom parsing or trend analysis.

Generated file:

```text
test-results/test-results.json
```

## Failure Artifacts

The framework captures:

- Screenshots on failure
- Videos on failure
- Traces on failure

These artifacts help with debugging and reduce time spent reproducing failures.

## Recommended Failure Review Process

When a test fails:

1. Check the failure message.
2. Review screenshot.
3. Open trace when needed.
4. Confirm whether it is a product bug, environment issue or flaky test.
5. Create a bug ticket or framework improvement task.
