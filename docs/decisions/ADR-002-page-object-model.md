# ADR-002: Page Objects and Reusable Components

- **Status:** Accepted
- **Date:** 2026-12-23

## Context
The test suite covers multiple application pages and shared navigation elements. Duplicating selectors and interaction sequences in specs would increase maintenance cost.

## Decision
Use page objects for page-specific locators/actions and component objects for reusable regions. Keep scenario intent and primary business assertions in test specs.

## Consequences
- Locator changes are centralized.
- Specs remain readable as user journeys.
- Abstractions must remain purposeful; avoid generic wrapper layers that obscure Playwright behavior.
