# DEMO-001 — Automation Plan

> Automation Test Planner output, produced via `/plan-automation` from `docs/test-design/test-cases/DEMO-001-test-cases.md`. One file per requirement ID.

### Automation Candidates by Layer

- **UI (Playwright):** TC-DEMO-001-01 — stable, single public page, high value as a pipeline smoke check.
- **API:** none — this requirement has no backend contract to test.
- **Performance:** none — no NFR was captured for this requirement, so no performance candidate is proposed (per the `k6-performance-testing` skill: no NFR means no candidate).

### Suite & Tag Plan

`smoke` — this is the pipeline's own sanity check, meant to run first and fast.

### Suggested Page Objects & Fixtures

New: `HomePage` (`tests/pages/HomePage.ts`) — wraps the "Get started" link. No existing fixtures to reuse (this is the first test in the boilerplate).

### Data & Environment Needs

None — public site, no test data, no environment config beyond the default `baseURL`.

### Risks / Flakiness Concerns

Low — Playwright's own documentation site is the target, and the "Get started → Installation" flow is the same smoke path Playwright ships in its own official quickstart scaffold.
