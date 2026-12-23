# ADR-001: Playwright Test with TypeScript

- **Status:** Accepted
- **Date:** 2026-12-23

## Context
The project needs a cross-browser UI automation framework that supports maintainable test organization, modern browser automation, diagnostics, and CI execution.

## Decision
Use Playwright Test with TypeScript as the primary UI automation stack. Use Playwright projects for Chromium, Firefox, and WebKit, and use the built-in runner, assertions, fixtures, and reporting capabilities.

## Consequences
- One test runner and TypeScript toolchain cover the supported browser projects.
- The team can use Playwright auto-waiting, web-first assertions, traces, screenshots, and video.
- Contributors must maintain compatible Node.js and Playwright versions and install the required browser binaries.
