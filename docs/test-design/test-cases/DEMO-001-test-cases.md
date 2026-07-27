# DEMO-001 — Test Cases

> Test Case Designer output, produced via `/design-test-cases` from `docs/requirements/analysis/DEMO-001-analysis.md`. The steps below are written 1:1 with the `test.step()` calls in `tests/e2e/demo-get-started.spec.ts` — that mapping is the whole point of this example, see the README's "Example test" section.

**Technique(s) Applied:** Use Case / Scenario Testing (single-path navigation flow, no partitions or combinations to cover).

## TC-DEMO-001-01

- **Title:** Visitor can reach the Installation guide from the homepage
- **Preconditions:** None (public page, no auth)
- **Priority:** P1 Critical
- **Type:** Happy Path
- **Traceability:** BR1, BR2, BR3 (DEMO-001)

**Steps:**

1. Navigate to the Playwright homepage
2. Confirm the homepage loaded
3. Click the "Get started" link
4. Confirm the Installation heading is visible

**Expected Result:** The visitor lands on the Installation guide page, and the "Installation" heading is visible.

## Coverage Notes

This demo requirement only has one realistic path, so one P1 test case is sufficient — it exists to prove the pipeline and the traceability convention end to end, not to model a real feature's full risk surface. A real feature would have negative/boundary cases here too, per the `test-design-techniques` skill.
