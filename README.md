# OrangeHRM Enterprise Playwright Framework

TypeScript + Playwright Test + Page Object Model, with browser projects, fixtures, HTML/JUnit reporting and GitHub Actions.

## Prerequisites

- Node.js 22 LTS (or a supported current LTS release)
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

Review `.env`. The public OrangeHRM demo has commonly published demo credentials `Admin` / `admin123`; public demo credentials can be changed or rate-limited. Use only the credentials permitted by the demo operator.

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
- GitHub Actions workflow
- Reusable API client and an opt-in API smoke test

## API testing note

The OrangeHRM public demo is a UI target. Do not assume undocumented internal endpoints are stable or supported. The API smoke test is intentionally skipped unless both `API_BASE_URL` and `API_SMOKE_PATH` are configured. Confirm an authorized API endpoint, authentication method and expected response contract before enabling it. Do not treat a page-load check as functional API coverage.

## GitHub Actions configuration

Add repository secrets:
- `TEST_USERNAME`
- `TEST_PASSWORD`

Optional repository variables:
- `BASE_URL` (for example `https://opensource-demo.orangehrmlive.com`)
- `API_BASE_URL`
- `API_SMOKE_PATH`

If `BASE_URL` is not defined as a GitHub variable, the framework falls back to the public OrangeHRM demo URL.

## Existing repository integration

Copy these files into the existing repository after reviewing its current structure and package scripts. Do not overwrite existing configuration blindly. Merge dependencies and scripts into the existing `package.json`, and merge workflow triggers/settings with any existing pipeline.

## Architecture rules

- Keep business assertions in test specs.
- Keep page locators and page-level actions in page objects.
- Keep cross-page reusable UI in components.
- Keep API transport code in `src/api`.
- Keep credentials out of source control.
- Keep tests independent and avoid shared mutable test data.
- Treat retries as diagnostics, not as a way to conceal flaky tests.
