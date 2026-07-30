---
description: Kick off Test Healer with a well-structured example input for a failing or flaky UI test.
argument-hint: failing test name/path + failure summary
---

Diagnose and, if it's safe to do so, repair the following failing or flaky UI test, using the `test-healer` subagent.

If arguments were passed to this command, treat them as the failing test details; otherwise fill in the template below before sending.

## Failing Test

**Test file / name:** [e.g. "tests/e2e/password-reset.spec.ts › TC-1042-04"]

**Failure summary:** [Paste the error message, or describe what Test Ops reported — e.g. "fails intermittently, element not found"]

**Trace/report link (if available):** [Link to the Playwright HTML report or trace file, optional but helpful]

$ARGUMENTS

---

### Example of a well-structured input (for reference)

**Test file / name:** `tests/e2e/password-reset.spec.ts › TC-1042-04: reset link reused after successful reset`

**Failure summary:** Fails about 1 in 5 runs with `TimeoutError: locator.click: Timeout 30000ms exceeded` on the "Reset password" button. Passes on manual retry.

**Trace/report link:** `playwright-report/index.html#?testId=...`

Now delegate to the `test-healer` subagent, using the process defined in its own instructions — classify the failure first (selector/timing/assertion/environment), only attempt a patch if it's selector or timing, and stop after 3 attempts if it's still failing.
