---
name: requirements-quality
description: Checklist and heuristics for judging whether a requirement or user story is clear, complete, and testable before analysis begins. Use when reviewing requirements, user stories, or acceptance criteria.
---

## INVEST (for user stories)

- **I**ndependent — doesn't require another unwritten story to make sense
- **N**egotiable — describes intent, not a rigid spec that forbids implementation choices
- **V**aluable — clear benefit to a user or the business
- **E**stimable — enough detail to size the work
- **S**mall — fits in a single analysis/test-design pass; split if it's really several requirements
- **T**estable — has a concrete, verifiable pass/fail condition

## SMART acceptance criteria

Acceptance criteria should be Specific, Measurable, Achievable, Relevant, Time-bound (where relevant). Prefer Given/When/Then phrasing — it forces a precondition, an action, and a verifiable outcome.

## Ambiguity red flags

Flag these when found, and ask for a number/rule instead of the vague term:

- Unquantified adjectives: "fast", "user-friendly", "handled appropriately", "reasonable", "secure" without a stated control
- Passive voice hiding the actor: "the request is validated" — validated by what rule, against what?
- Missing negative path: only the happy path is described
- Undefined roles/permissions: "the user" when there are multiple user types with different access
- Conflicting requirement IDs: this requirement contradicts something already in the codebase/docs
- "Handle errors" with no specification of which errors or what "handle" means (retry? surface a message? log and continue?)

## Severity levels for review findings

- **Blocker** — cannot proceed to analysis without this being resolved (ambiguous actor, missing acceptance criteria, contradicts existing behavior)
- **Major** — analysis can proceed but will have to make and flag an assumption
- **Minor** — cosmetic/wording issue, doesn't affect analysis or test design
