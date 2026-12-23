# ADR-003: Runtime Secrets and Conservative API Scope

- **Status:** Accepted
- **Date:** 2026-12-23

## Context
Authenticated tests need credentials, while the target is a shared public demo whose version, data, and API capabilities may vary.

## Decision
Inject UI credentials through environment variables locally and GitHub Actions environment secrets in CI. Never commit credentials. Keep API smoke coverage opt-in until a documented endpoint, authentication mechanism, and response contract are verified for the target environment. Prefer read-only API checks.

## Consequences
- Authenticated tests skip with a clear reason when credentials are not configured.
- CI jobs must reference the GitHub Environment that owns the secrets.
- API coverage cannot be described as complete based only on a configurable request client or an unverified smoke path.
- Secret values must not appear in logs, screenshots, reports, or issue comments.
