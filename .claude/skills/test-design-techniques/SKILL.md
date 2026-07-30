---
name: test-design-techniques
description: ISTQB-aligned black-box and experience-based test design techniques, plus the test case template and priority scheme. Use when designing test cases or checklists from a functional analysis.
---

## Technique menu

**Equivalence Partitioning** — split input into classes where any one value represents the whole class (valid/invalid partitions). Use for any field or parameter with a range or category of acceptable values.

**Boundary Value Analysis** — test the edges of each partition (min, min-1, min+1, max, max-1, max+1). Pairs naturally with Equivalence Partitioning — always do both together.

**Decision Table Testing** — build a table of conditions × actions when a rule depends on a *combination* of business conditions (e.g., discount eligibility depending on user tier + cart value + promo code). One test case per column/rule.

**State Transition Testing** — model valid states and transitions (e.g., order: draft → submitted → approved → shipped) and test valid transitions, invalid transitions, and edge states (re-entering a state, skipping a state).

**Use Case / Scenario Testing** — walk a realistic end-to-end user journey across multiple features, not just one screen/rule in isolation.

**Pairwise (Combinatorial) Testing** — when several independent parameters each have multiple values and full combinatorial coverage isn't feasible, cover every *pair* of values at least once. Use for configuration-heavy features.

**Checklist-Based Testing** — a non-scripted list of things to sanity-check (accessibility basics, common regressions, cross-cutting concerns) that don't need a formal step-by-step case.

**Error Guessing / Exploratory Charters** — based on experience, target likely trouble spots (empty states, concurrent edits, network interruption, copy-paste input, locale/timezone). Write as a charter (mission + areas to probe), not scripted steps.

## Choosing a technique

| Situation | Technique |
|---|---|
| Single input field with a valid range | Equivalence Partitioning + BVA |
| Rule depends on multiple conditions together | Decision Table |
| Entity has a lifecycle/status | State Transition |
| Multi-step user journey | Use Case / Scenario |
| Many independent config options | Pairwise |
| "We always miss this" risk | Error Guessing |

## Test case template

```
ID: TC-<requirement-ref>-<n>
Title: <short, describes the scenario>
Preconditions: <state required before the test>
Steps: <numbered>
Expected Result: <verifiable outcome>
Priority: P1 Critical / P2 High / P3 Medium / P4 Low
Type: Happy Path / Negative / Boundary / Edge / Regression
Traceability: <business rule / flow ID from the analysis>
```

## Priority scheme (risk-based)

Priority = Likelihood of failure × Impact if it fails.

- **P1 Critical** — core flow, high impact if broken, blocks release
- **P2 High** — important flow or common edge case
- **P3 Medium** — secondary flow, moderate impact
- **P4 Low** — rare edge case, low impact, cosmetic
