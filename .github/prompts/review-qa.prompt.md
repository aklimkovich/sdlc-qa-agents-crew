---
description: Kick off a QA Lead review pass with a well-structured example input.
name: review-qa
argument-hint: [test cases + all implemented test code]
agent: QA Lead
---

Review the test case design and every implemented layer for this feature.

## Artifacts to Review

**Test Cases & Checklist:** ${input:testCases:Paste or reference the Test Case Designer's output}

**UI Implementation:** ${input:uiCode:Reference the file(s)/PR, or paste relevant snippets — enter "N/A" if this lane wasn't used}

**API Implementation:** ${input:apiCode:Reference the file(s)/PR — enter "N/A" if this lane wasn't used}

**Performance Implementation:** ${input:perfCode:Reference the file(s)/PR — enter "N/A" if this lane wasn't used}

---

### Example of a well-structured input (for reference)

**Test Cases:** TC-1042-01 through TC-1042-04, see design doc

**UI Implementation:** `tests/e2e/password-reset.spec.ts`, page objects `ForgotPasswordPage`/`ResetPasswordPage`

**API Implementation:** `tests/api/password-reset.spec.ts`

**Performance Implementation:** N/A — endpoint wasn't flagged as an NFR-bearing candidate this cycle

Now review using the checklists and output format defined in your instructions.
