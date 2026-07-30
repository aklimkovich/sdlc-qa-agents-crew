---
name: test-analysis
description: Analyze failing or flaky automated tests to identify root causes. Use when tests are failing in CI, producing inconsistent results, or when triaging a test report.
---

## Analysis Process

1. Read the error message and stack trace in full — don't pattern-match on the test name alone.
2. Classify the failure type: selector, timing, assertion, or environment (see below).
3. Check whether it fails consistently or only sometimes (flaky) — a different fix path for each.
4. Reproduce the failure pattern locally if possible.
5. Propose a deterministic fix, not a wider wait or a retry-and-hope.

## Common Root Causes

- **Selector issue** — element not found, renamed, or the locator matched multiple elements. Fix: update locator, follow the priority order in `playwright-standards`.
- **Timing issue** — element not ready when the action/assertion ran. Fix: replace manual waits with a web-first `expect()` assertion that auto-retries; never patch with `waitForTimeout`.
- **Assertion issue** — the expected value itself is wrong (stale fixture data, off-by-one, wrong locale/format assumption).
- **Environment issue** — test data or app state wasn't reset between runs, or the run depended on another test's side effect (test independence violation — see `automation-coding-standards`).

## Flaky vs. Consistently Failing

- **Flaky** (passes on retry): usually timing or shared-state. Do not silence with a retry-and-ignore — log it and file for investigation; retries mask real bugs.
- **Consistently failing**: usually a real regression, a selector that changed, or a genuinely wrong assertion. Treat as a priority fix, not noise.

## Output Format

### Problem
### Root Cause
### Fix (with code)
### Prevention Tip (what standard/rule would have caught this earlier)
