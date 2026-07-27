# DEMO-001 — Functional Analysis

> This folder holds the System Analyst's output — the "BA tech requirements" artifact the rest of the pipeline is built from. One file per requirement ID, produced by running `/analyze-requirement` against the matching file in `docs/requirements/business/`.

**Reviewer Status:** APPROVED FOR ANALYSIS (no blocking issues)

### Feature Summary

Visitors on the Playwright homepage can click a "Get started" link that navigates directly to the Installation guide.

### Business Rules

1. The homepage must render a link with the accessible name "Get started" (DEMO-001-AC1).
2. Clicking that link navigates to the installation guide (DEMO-001-AC2).
3. The installation guide page exposes a heading with the accessible name "Installation" (DEMO-001-AC3).

### Data & State

None — this is a static navigation flow, no persisted state.

### Flows

- **Main:** Homepage loads → visitor clicks "Get started" → Installation page loads.
- **Alternate/Error:** None identified — single-path navigation.

### Edge Cases & Risks

- Link text or destination could change with a site redesign — this test should be treated as a smoke check, not a deep content test.

### Non-Functional Requirements

None specified for this demo requirement.

### Open Questions

None — this is a self-contained demo requirement with no ambiguity.

### Traceability Map

| Business Rule | Requirement Reference |
|---|---|
| BR1 | DEMO-001-AC1 |
| BR2 | DEMO-001-AC2 |
| BR3 | DEMO-001-AC3 |
