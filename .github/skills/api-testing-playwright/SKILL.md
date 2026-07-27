---
name: api-testing-playwright
description: Best practices for API/contract testing using Playwright's request (APIRequestContext) fixture. Use when planning, writing, or reviewing API-level Playwright tests.
---

## When to use an API test instead of a UI test

- The business logic under test is reachable via a REST/GraphQL endpoint without needing the UI to exercise it
- Setting up state for a UI test (e.g. seeding a user, an order) is faster and more stable via API than clicking through the UI
- Contract/schema verification that shouldn't depend on frontend rendering
- Regression coverage for a rule already covered once at the UI layer doesn't need a second, slower, flakier UI test — cover it here instead

## Structure

- Use Playwright's built-in `request` fixture / `APIRequestContext` rather than a separate HTTP client — this keeps auth/session/`storageState` reuse consistent with UI tests when a suite needs both
- One test file per resource/endpoint group, mirroring the API's own structure
- AAA still applies: Arrange (build payload/headers), Act (call the endpoint), Assert (status + body + headers)

## Assertions

- Always assert the status code explicitly (`200` vs `201` vs `204` are different things) — don't rely on a generic "ok" check alone
- Validate response shape with a schema check (e.g. zod/ajv, or an explicit expected-keys check), not a deep-equal against the whole payload — deep-equal breaks the moment an unrelated field is added
- Assert only the fields relevant to the test's intent; don't assert volatile fields (timestamps, auto-increment IDs) unless you're specifically testing their format

## Auth & environment

- Reuse authenticated `storageState`/bearer tokens via fixtures — don't re-authenticate per test unless the auth flow itself is what's under test
- Base URL and credentials come from project config/environment variables, never hardcoded in the test file (see Dependency Inversion in `automation-coding-standards`)

## Data & independence

- Each test creates its own test data via API calls and either tears it down or uses a unique/namespaced identifier — no test should depend on data another test left behind
- Setup should be idempotent: a fixture that creates a resource should handle "already exists" gracefully on re-run

## Forbidden patterns

- Testing the same business rule exhaustively at both the UI and API layer — pick the layer once, per the Automation Test Planner's pyramid decision, and don't duplicate
- Hardcoded tokens/credentials/base URLs in a test file
- Asserting on volatile fields without an explicit reason
