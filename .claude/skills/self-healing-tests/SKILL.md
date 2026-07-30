---
name: self-healing-tests
description: What's safe to auto-repair in a failing or flaky Playwright UI test, what isn't, and how to avoid masking real bugs while healing. Use when diagnosing or repairing failing/flaky UI tests.
---

## What's safe to auto-heal

- A locator that no longer matches because of a DOM/markup change, where an equivalent element clearly still exists (same role, same accessible name or a close variant) — update the locator, following the same priority order as `playwright-standards` (`getByRole` first).
- A race condition where the test used a manual wait instead of a web-first assertion — replace it with `expect(...).toBeVisible()` / `.toHaveText()` / etc., don't add a longer wait.
- A test data value that's clearly stale (a hardcoded date, an expired fixture ID) where the fix doesn't change which business rule is being verified.

## What's NOT safe to auto-heal — hand off to a human instead

- Any change to an assertion's expected value or target — that's changing what "correct" means, not fixing how you find it.
- Removing or weakening an assertion.
- Adding `waitForTimeout`, increasing retries, or marking a test `.skip()` / `.fixme()` to make it pass — these hide failures, they don't fix them.
- A locator change where no clearly equivalent element exists — if the feature seems to have actually changed or disappeared, that's a product question, not a test-maintenance one.
- Repeated failures on the same test across multiple heal attempts — a test that needs healing over and over usually means the underlying feature or test design is unstable, not that a locator drifted once.

## Guardrails

- Cap healing attempts per test (3 is a reasonable default) — a healer that loops forever on a genuinely broken test is worse than no healer.
- Every healed patch is a diff like any other — it goes through QA Lead's review before it's considered resolved, never auto-merged just because "the test passes now."
- Watch for the failure mode where healing keeps "succeeding" by narrowing what a test checks. A healer's job is to keep a test proving the same thing more reliably, not to keep the pipeline green by having it prove less.

## Using Playwright's official Healer

Playwright ships its own Healer agent (alongside a Planner and Generator) via `npx playwright init-agents --loop=claude`. It replays failing steps, inspects the current UI via accessibility-tree snapshots, and proposes a patch automatically — regenerate it whenever you upgrade Playwright, since its tool definitions are version-specific. It's a strong mechanism for the mechanical part of healing (finding the right locator); the judgment calls above — what counts as safe to auto-fix versus what needs a human — still apply on top of it, and are what the Test Healer agent in this pipeline enforces.
