# OrangeHRM Enterprise Playwright Framework

TypeScript + Playwright Test + Page Object Model, with browser projects, fixtures, HTML/JUnit reporting and failure diagnostics.

## Prerequisites

- Node.js 20 or later (use a supported LTS release)
- npm
- Git
- Access to the OrangeHRM demo application

## Setup

```bash
npm install
npx playwright install
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Set `TEST_USERNAME` and `TEST_PASSWORD` in your local `.env` file using credentials currently authorized for the demo. Authenticated UI tests are skipped when these variables are absent. No demo password is embedded in source code. Do not commit `.env` or real credentials.

## Run

```bash
npm run typecheck
npm test
npm run test:chromium
npm run test:headed
npm run report
```

Run an individual spec:

```bash
npx playwright test tests/ui/login.spec.ts --project=chromium
```

Run smoke-tagged tests:

```bash
npm run test:smoke
```

## Test scope included

- Valid and invalid login
- Dashboard visibility
- Logout
- Admin and PIM navigation
- Cross-browser projects: Chromium, Firefox, WebKit
- HTML and JUnit reports
- Failure screenshots, video and traces
- Reusable API client and an opt-in API smoke test

## API testing note

The OrangeHRM public demo is currently treated as a UI target. Do not assume undocumented internal endpoints are stable or supported. The API smoke test is intentionally skipped unless both `API_BASE_URL` and `API_SMOKE_PATH` are configured. Confirm an authorized API endpoint, authentication method and expected response contract before enabling it. Do not treat a page-load check as functional API coverage.

## GitHub Actions configuration

Add repository secrets:
- `TEST_USERNAME`
- `TEST_PASSWORD`

Optional repository variables:
- `BASE_URL` (defaults to `https://opensource-demo.orangehrmlive.com`)
- `API_BASE_URL`
- `API_SMOKE_PATH`

## Engineering documentation

- [Agent instructions](AGENTS.md)
- [Architecture overview](docs/architecture.md)
- [Design guidelines](docs/design.md)
- [Architecture decision records](docs/decisions/README.md)
- [Test strategy](docs/test-strategy.md)
- [Test data strategy](docs/test-data-strategy.md)
- [CI/CD guide](docs/ci-cd.md)
- [Quality metrics](docs/quality-metrics.md)
- [Contribution guide](CONTRIBUTING.md)

## Architecture rules

- Keep business assertions in test specs.
- Keep page locators and page-level actions in page objects.
- Keep cross-page reusable UI in components.
- Keep API transport code in `src/api`.
- Keep credentials out of source control.
- Keep tests independent and avoid shared mutable test data.
- Treat retries as diagnostics, not as a way to conceal flaky tests.

## Current development scope

The initial framework foundation is in place. Work in progress is tracked in GitHub issues. Cross-browser execution and CI workflow hardening are tracked separately. OrangeHRM API coverage remains pending verification of a supported API contract.
