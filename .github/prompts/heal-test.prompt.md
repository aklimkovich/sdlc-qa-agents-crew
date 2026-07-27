---
description: Kick off Test Healer with a well-structured example input for a failing or flaky UI test.
name: heal-test
argument-hint: [failing test name/path + failure summary]
agent: Test Healer
---

Diagnose and, if it's safe to do so, repair the following failing or flaky UI test.

## Failing Test

**Test file / name:** ${input:testName:e.g. "tests/e2e/password-reset.spec.ts › TC-1042-04"}

**Failure summary:** ${input:failureSummary:Paste the error message, or describe what Test Ops reported — e.g. "fails intermittently, element not found"}

**Trace/report link (if available):** ${input:traceLink:Link to the Playwright HTML report or trace file, optional but helpful}

---

### Example of a well-structured input (for reference)

**Test file / name:** `tests/e2e/password-reset.spec.ts › TC-1042-04: reset link reused after successful reset`

**Failure summary:** Fails about 1 in 5 runs with `TimeoutError: locator.click: Timeout 30000ms exceeded` on the "Reset password" button. Passes on manual retry.

**Trace/report link:** `playwright-report/index.html#?testId=...`

Now diagnose using the process in your instructions — classify the failure first (selector/timing/assertion/environment), only attempt a patch if it's selector or timing, and stop after 3 attempts if it's still failing.
