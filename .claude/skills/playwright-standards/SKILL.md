---
name: playwright-standards
description: Apply Playwright best practices when creating, editing, or reviewing UI tests. Use when writing Playwright tests, fixing selectors, planning automation, or reviewing test stability.
---

## Locator Priority

1. `getByRole()`
2. `getByLabel()`
3. `getByTestId()`
4. `getByText()`
5. CSS selectors (last resort — avoid XPath entirely)

## Test Structure Rules

- Use `test.describe()` for grouping
- Use `test.step()` to describe each action
- Keep tests independent — no shared state, no ordering dependency between tests
- Use async/await throughout
- Prefer `locator()` over `$()`/`$$()`
- One logical assertion focus per test — don't bury five unrelated checks in one test

## Stability Rules

- NEVER use `waitForTimeout()` — use `expect()` web-first assertions instead, they auto-retry
- Rely on Playwright's auto-waiting rather than manual polling
- Add meaningful test names that describe the user action and expected outcome, not implementation detail
- Enable trace/screenshot/video **on first retry** in CI so failures are debuggable without reproducing locally
- Run independent test files in parallel; keep any necessarily-serial tests explicitly marked as such

## Page Object Model Rules

- One Page Object per page/component (Single Responsibility)
- No assertions inside Page Object Models — they expose actions and locators, the test does the asserting
- Extend a shared base page class for common behavior rather than duplicating it

## Forbidden Patterns

- Hard waits (`waitForTimeout`)
- XPath selectors
- Assertions inside Page Object Models
- Test-to-test dependencies (test B assumes test A already ran)
