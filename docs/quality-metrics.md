# Quality Metrics and Reporting

## Purpose
Use metrics to understand test-suite health and product risk, not to optimize for a high pass percentage alone.

## Baseline metrics
Track per run and over time:
- Executed, passed, failed, flaky, and skipped tests.
- Pass rate among executed tests, with skipped tests reported separately.
- Results by browser project.
- Failure category: product defect, automation defect, environment/demo instability, or test-data issue.
- Retry recovery rate and repeated flaky-test count.
- Mean time to diagnose and resolve test failures.
- CI duration and artifact availability.

## Coverage measures
Maintain a traceable map from business risk / requirement to test scenarios. Report coverage by workflow and risk priority, not merely by number of test cases.

Current baseline workflows: login validation, authenticated login, dashboard visibility, logout, Admin navigation, and PIM navigation.

## Reporting rules
- Never combine skipped tests with passed tests.
- A retry-pass should be reported as flaky/recovered, not as a clean first-attempt pass.
- Report browser-specific outcomes.
- Distinguish automation coverage from product quality; a passing suite does not prove absence of defects.
- Record known environment limitations and unverified areas such as API, accessibility, performance, and security.

## Review cadence
Review failures on each CI run. Review trends and test value during each significant framework milestone or release-readiness review.
