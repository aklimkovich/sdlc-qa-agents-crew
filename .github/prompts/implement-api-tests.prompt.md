---
description: Kick off API Test Developer with a well-structured example input.
name: implement-api-tests
argument-hint: [automation plan text, API candidates]
agent: API Test Developer
---

Implement the Playwright API tests for the following automation plan.

## Automation Plan (API Candidates)

${input:plan:Paste the Automation Test Planner's API Endpoints/Contracts to Cover section, plus any relevant test case IDs}

---

### Example of a well-structured input (for reference)

**API Candidates:** TC-1042-02 (P1) — `POST /api/password-reset` with an unregistered email

**Endpoints:** `POST /api/password-reset`, `GET /api/password-reset/:token/validate`

**Auth:** None required for these endpoints; reuse the existing `apiContext` fixture for base URL/config

Now implement following the api-testing-playwright and automation-coding-standards skills, and run the suite before handing off.
