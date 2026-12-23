# Framework Architecture

## Purpose and scope
This repository provides a maintainable UI automation foundation for the OrangeHRM public demo using TypeScript and Playwright Test. The current scope is browser-based functional coverage. API automation remains opt-in until a supported endpoint, authentication flow, and response contract are verified.

## Logical layers

```text
Playwright Test Specs
        |
        v
Fixtures and Test Context
        |
        v
Page Objects ---- Reusable UI Components
        |
        v
Playwright Browser / Page
        |
        v
OrangeHRM Demo Application

Configuration -> Environment variables and runtime settings
API Client     -> Optional API transport (separate from UI page objects)
Reporting      -> HTML/JUnit plus failure diagnostics
CI             -> GitHub Actions
```

## Responsibilities
- `tests/ui`: user-facing scenarios, setup orchestration, and business assertions.
- `src/fixtures`: shared Playwright fixtures and page-object lifecycle.
- `src/pages`: page-level locators and actions.
- `src/components`: reusable navigation/header or other cross-page UI.
- `src/config`: environment and runtime configuration; secrets are never committed.
- `src/api`: API transport primitives. This layer does not imply that a demo endpoint is verified or safe to exercise.
- `.github/workflows`: CI orchestration, browser installation, validation, and artifact retention.

## Runtime flow
1. Playwright loads configuration and environment variables.
2. Fixtures create isolated browser contexts and page objects.
3. Authenticated tests check credential availability and skip with an explicit reason when credentials are absent.
4. A page object performs user actions; the spec asserts the resulting user-visible state and route.
5. Playwright emits configured reports and failure diagnostics.
6. GitHub Actions uploads reports and diagnostics as run artifacts.

## Quality attributes
- Isolation: each test receives an independent browser context.
- Portability: local and CI execution use the same Playwright test entry points.
- Security: credentials are injected at runtime through environment variables or GitHub environment secrets.
- Diagnosability: HTML/JUnit reports and traces/screenshots/videos aid failure analysis.
- Maintainability: page objects and components reduce duplicated selectors while specs retain scenario intent.

## Current limitations
- Authenticated test coverage depends on authorized OrangeHRM demo credentials and demo availability.
- Public demo behavior and test data may change independently of this repository.
- API automation is not considered production-ready until its contract and authentication are verified.
- Cross-browser support is configured, but a green CI run is the evidence required for a given commit.
