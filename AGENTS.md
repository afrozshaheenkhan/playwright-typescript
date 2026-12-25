# Repository Agent Instructions

## Mission
Maintain a reliable, readable Playwright + TypeScript automation framework for the OrangeHRM demo. Prefer observable user outcomes over implementation-detail assertions.

## Before changing code
- Read `README.md`, `docs/architecture.md`, `docs/design.md`, and relevant records in `docs/decisions/`.
- Inspect the existing implementation before introducing abstractions or dependencies.
- Check related GitHub issues and pull requests; keep ticket status aligned with verified work.

## Engineering rules
- Use TypeScript strictness and the existing Playwright Test configuration.
- Keep tests independent; do not share mutable test state between tests or workers.
- Keep test intent and business assertions in specs, locators and page-level actions in page objects, shared UI in components, and setup in fixtures.
- Prefer role-, label-, and text-based locators. Use CSS/XPath only when semantic locators are not practical; explain brittle selectors.
- Use Playwright web-first assertions and auto-waiting. Avoid fixed sleeps.
- Never hardcode credentials, tokens, or personal data. Read secrets from environment variables / GitHub Actions secrets. Never print secret values.
- Do not create, update, or delete demo data unless the test has an approved cleanup strategy.
- Do not enable API coverage against undocumented endpoints. Verify the supported API contract and auth flow first.
- Do not hide instability with retries or broad catch blocks. Investigate root causes.
- Preserve reports, screenshots, videos, and traces on failure without uploading secrets.

## Validation
For code changes, run:
1. `npm run typecheck`
2. The narrow affected Playwright spec locally when credentials are available.
3. The relevant CI workflow and review the final run result.

Report what was actually executed and distinguish passed, failed, and skipped tests. Never claim CI passed while it is queued or still running.

## Documentation
Update README and relevant architecture/design/decision docs whenever structure, execution, security, dependencies, or framework conventions change. Keep decisions dated and record context, decision, consequences, and status.

## Pull requests and issues
Use focused commits and descriptive messages. Link relevant issues. Do not merge or close issues unless acceptance criteria are verified and the user authorizes the action where required.
