# CI/CD Guide

## Workflow
The GitHub Actions workflow is `.github/workflows/playwright.yml`.

Current pipeline:
1. Trigger on pushes to `main` and `feature/**`, pull requests targeting `main`, or manual dispatch.
2. Checkout repository.
3. Set up Node.js 22.
4. Install npm dependencies.
5. Install Playwright browsers and operating-system dependencies.
6. Run TypeScript typecheck.
7. Run the Playwright suite.
8. Upload HTML report and test diagnostics even when tests fail.

## Environment and secrets
The Playwright job references GitHub Environment `demo_env`. Configure:
- Environment secret `TEST_USERNAME`
- Environment secret `TEST_PASSWORD`
- Optional environment variable `BASE_URL`

Do not place secret values in repository files, workflow YAML, issue comments, or logs. If the Environment has required reviewers or deployment protection rules, a workflow may wait for approval.

## Artifacts
The workflow uploads `playwright-report/` and `test-results/` for 14 days. Review traces, screenshots, and videos for failed tests. Ensure diagnostic artifacts do not expose secrets or personal data.

## Failure triage
- Typecheck failure: fix TypeScript/configuration issues before browser debugging.
- Browser install failure: inspect runner and Playwright version compatibility.
- Login failures: check demo availability, credential validity, and environment binding without printing secrets.
- Navigation failures: inspect the actual page, heading, URL, and trace before changing assertions.
- Intermittent failures: investigate timing, shared test data, and external demo instability; do not simply increase retries.
- Skipped tests: read skip reasons and confirm whether the missing prerequisite is expected.

## Current limitations
The workflow currently uses `npm install` because a committed lockfile was not present at the time of setup. For reproducible dependency resolution, commit the appropriate package lock and migrate CI to `npm ci`. CI success must be verified for each commit; workflow configuration alone is not proof of a healthy pipeline.
