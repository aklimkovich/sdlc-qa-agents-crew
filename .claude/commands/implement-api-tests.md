---
description: Kick off API Test Developer with a well-structured example input.
argument-hint: automation plan text, API candidates
---

Implement the Playwright API tests for the following automation plan, using the `api-test-developer` subagent.

If arguments were passed to this command, treat them as the plan; otherwise fill in the template below before sending.

## Automation Plan (API Candidates)

[Paste the automation-test-planner subagent's API Endpoints/Contracts to Cover section, plus any relevant test case IDs]

$ARGUMENTS

---

### Example of a well-structured input (for reference)

**API Candidates:** TC-1042-02 (P1) — `POST /api/password-reset` with an unregistered email

**Endpoints:** `POST /api/password-reset`, `GET /api/password-reset/:token/validate`

**Auth:** None required for these endpoints; reuse the existing `apiContext` fixture for base URL/config

Now delegate to the `api-test-developer` subagent, following the api-testing-playwright and automation-coding-standards skills, and run the suite before handing off.
