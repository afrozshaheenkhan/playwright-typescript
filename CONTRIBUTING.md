# Contributing

## Before you start
1. Read [AGENTS.md](AGENTS.md), [Architecture](docs/architecture.md), [Design](docs/design.md), and the [Test Strategy](docs/test-strategy.md).
2. Find or create a GitHub issue describing the change and acceptance criteria.
3. Create a focused branch from the agreed base.

## Implementation expectations
- Follow the existing TypeScript, Playwright, fixture, page-object, and component conventions.
- Prefer semantic locators and web-first assertions.
- Keep tests independent and safe for a shared demo environment.
- Do not add credentials or tokens to source, fixtures, test data, logs, screenshots, or documentation.
- Avoid undocumented APIs and destructive test operations.
- Update docs and ADRs when a change affects architecture, conventions, dependencies, security, or CI.

## Local validation
```bash
npm install
npx playwright install
npm run typecheck
npm test
```

For a focused test:
```bash
npx playwright test tests/ui/navigation.spec.ts --project=chromium
```

Authenticated tests require `TEST_USERNAME` and `TEST_PASSWORD` in an ignored local `.env` file. Never paste secret values into an issue or pull request.

## Pull request checklist
- [ ] Scope and linked issue are clear.
- [ ] TypeScript typecheck passes.
- [ ] Relevant tests pass locally or CI limitations are explained.
- [ ] New/changed tests assert user-visible behavior.
- [ ] No fixed sleeps, hardcoded secrets, or unsafe demo data mutations.
- [ ] Reports and diagnostics contain no secrets.
- [ ] Documentation and ADRs are updated where applicable.
- [ ] CI result is reviewed; queued/running jobs are not described as passed.
