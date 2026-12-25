# Test Data Strategy

## Current approach
The target is a shared public OrangeHRM demo. The framework currently prioritizes authentication and read-only navigation. It does not assume exclusive ownership of demo records.

## Credentials
- Local credentials are supplied through ignored `.env` values.
- CI credentials are supplied through GitHub Actions secrets in the configured `demo_env` environment.
- Required names: `TEST_USERNAME` and `TEST_PASSWORD`.
- Do not commit, print, screenshot, or attach credential values.
- Tests must skip with an explicit reason when credentials are absent; do not silently fall back to public or hardcoded credentials.

## Data safety rules
- Prefer read-only assertions.
- Never delete, update, or create shared demo records without an approved test-data plan.
- Do not rely on fixed employee names, IDs, or record counts unless the target environment guarantees them.
- If mutation coverage is introduced, define unique test data, collision handling, ownership, cleanup, and failure recovery before implementation.
- Avoid parallel tests that mutate the same records.

## Future controlled environments
For a dedicated non-production environment, define:
- Seeded baseline data and versioning.
- Per-run unique identifiers.
- Setup and teardown ownership.
- Cleanup verification and orphan-data handling.
- Role and permission fixtures.
- Data retention and privacy expectations.

## API data
Use only authorized documented endpoints. Prefer GET/read-only operations until an explicit API test-data lifecycle is approved. Never infer that an endpoint is supported merely because it responds.
