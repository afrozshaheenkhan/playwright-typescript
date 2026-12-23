# Test Strategy

- **Status:** Initial baseline
- **Target:** OrangeHRM public demo
- **Framework:** Playwright Test + TypeScript

## Objectives
Validate critical user-facing workflows reliably across Chromium, Firefox, and WebKit. Keep test results actionable and make environment limitations visible.

## Scope and priorities
### P0 — Smoke / release confidence
- Login page loads and key controls are available.
- Invalid login produces the expected user-facing validation.
- Authenticated login succeeds when authorized credentials are configured.
- Dashboard becomes visible after login.
- Logout returns the user to the login experience.

### P1 — Core navigation regression
- Admin navigation opens the System Users listing.
- PIM navigation opens the Employee List.
- Verify both the destination page's identifying heading and the expected application route.

### P2 — Future expansion
- Role-based access and authorization boundaries.
- Search, filter, pagination, and detail views in Admin/PIM.
- Form validation and CRUD workflows only where test data ownership and cleanup are agreed.
- Accessibility, responsive, and visual checks when scope and baselines are defined.
- API contract tests only after supported endpoint/auth contracts are confirmed.

## Test levels
- **UI functional:** current primary coverage.
- **API:** client scaffold exists; functional contract coverage is pending endpoint verification.
- **Integration / end-to-end:** user journeys through the public demo.
- **Non-functional:** performance, security, accessibility and visual regression are not currently claimed as covered.

## Browser matrix
Chromium, Firefox and WebKit are configured as Playwright projects. A configured project is not proof of passing coverage; report actual execution results for each commit.

## Execution policy
- Pull requests and pushes to configured branches run typecheck and Playwright tests in CI.
- Authenticated cases require environment-provided credentials; if absent, they skip with a reason.
- Invalid-login tests must use safe invalid input and must not lock accounts.
- CI retries are limited to one retry for diagnostics. Track flaky tests rather than accepting repeated retry passes as healthy.
- Do not use fixed sleeps; prefer auto-waiting locators and web-first assertions.

## Entry / exit criteria
Entry: application reachable, dependencies installed, browser binaries installed, and authorized credentials configured for authenticated scope.

Exit: typecheck passes; all in-scope tests pass on the required browser matrix; skipped tests are explained; no unresolved critical defects; artifacts reviewed for failure diagnostics and secret leakage.

## Known constraints
The public demo is shared and may change or be unavailable. Test accounts, roles, data, and API support are not controlled by this repository. Keep tests read-only unless explicit data ownership and cleanup are established.
