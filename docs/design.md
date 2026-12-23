# Framework Design Guidelines

## Test design
- Express scenarios in terms of user journeys and observable outcomes.
- Keep each test focused on one behavior and independently executable.
- Prefer deterministic preconditions and avoid relying on test execution order.
- Use stable, semantic locators such as accessible roles, labels, and visible text.
- Assert both a meaningful page state and route when navigation is the behavior under test.

## Page Object Model
- A page object owns the locators and actions for one page.
- Components own reusable UI regions shared by multiple pages.
- Page objects expose intention-revealing methods (for example, opening a module) rather than leaking low-level click sequences into every spec.
- Avoid turning page objects into assertion-heavy test scripts; keep scenario expectations in specs unless a reusable page readiness contract is clearly appropriate.

## Waiting and reliability
- Use Playwright locator actions and web-first assertions, which wait for the expected state.
- Avoid arbitrary `waitForTimeout` calls.
- Use URL assertions that reflect the actual application route, not guessed legacy module paths.
- Retries are diagnostic safety nets, not a substitute for fixing flaky tests.

## Test data and authentication
- Inject credentials through `.env` locally or GitHub Actions secrets.
- Keep `.env` out of source control; commit only safe placeholders in `.env.example`.
- Do not assume public demo credentials are permanent.
- Prefer read-only tests. Any future data mutation must define unique test data, ownership, and cleanup.

## API test design
- Use only documented and verified endpoints with authorized credentials.
- Assert response status, schema/shape, and meaningful business fields.
- Keep API setup independent from UI page objects.
- Do not use destructive endpoints against shared public demo environments.

## Reporting and diagnostics
- Retain HTML/JUnit output and failure screenshots, video, and trace according to Playwright configuration.
- Review traces and error context before changing selectors or increasing timeouts.
- Avoid exposing credentials, cookies, authorization headers, or sensitive response bodies in logs and artifacts.
