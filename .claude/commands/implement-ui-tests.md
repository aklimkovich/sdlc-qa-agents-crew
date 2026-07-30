---
description: Kick off Automation Test Developer (UI) with a well-structured example input.
argument-hint: automation plan text, UI candidates
---

Implement the Playwright UI tests for the following automation plan, using the `automation-test-developer` subagent.

If arguments were passed to this command, treat them as the plan; otherwise fill in the template below before sending.

## Automation Plan (UI Candidates)

[Paste the automation-test-planner subagent's UI Automation Candidates, Suite & Tag Plan, and Suggested Page Objects/Fixtures sections]

$ARGUMENTS

---

### Example of a well-structured input (for reference)

**UI Candidates:** TC-1042-01 (P1), TC-1042-04 (P2)

**Suite/Tag:** regression, critical-path

**Page Objects:** `ForgotPasswordPage` (new), `ResetPasswordPage` (new), reuse `AuthFixture` for session state

Now delegate to the `automation-test-developer` subagent, following the playwright-standards and automation-coding-standards skills, and run the suite before handing off.
