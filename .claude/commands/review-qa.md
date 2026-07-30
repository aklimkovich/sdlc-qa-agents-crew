---
description: Kick off a QA Lead review pass with a well-structured example input.
argument-hint: test cases + all implemented test code
---

Review the test case design and every implemented layer for this feature, using the `qa-lead` subagent.

If arguments were passed to this command, treat them as the artifacts to review; otherwise fill in the template below before sending.

## Artifacts to Review

**Test Cases & Checklist:** [Paste or reference the test-case-designer subagent's output]

**UI Implementation:** [Reference the file(s)/PR, or paste relevant snippets — enter "N/A" if this lane wasn't used]

**API Implementation:** [Reference the file(s)/PR — enter "N/A" if this lane wasn't used]

**Performance Implementation:** [Reference the file(s)/PR — enter "N/A" if this lane wasn't used]

$ARGUMENTS

---

### Example of a well-structured input (for reference)

**Test Cases:** TC-1042-01 through TC-1042-04, see design doc

**UI Implementation:** `tests/e2e/password-reset.spec.ts`, page objects `ForgotPasswordPage`/`ResetPasswordPage`

**API Implementation:** `tests/api/password-reset.spec.ts`

**Performance Implementation:** N/A — endpoint wasn't flagged as an NFR-bearing candidate this cycle

Now delegate to the `qa-lead` subagent, using the checklists and output format defined in its own instructions.
