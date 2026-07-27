---
name: acceptance-criteria-authoring
description: Business-Analyst best practices for writing clear, testable acceptance criteria from a functional analysis — SMART criteria, format options (plain vs Gherkin), and common anti-patterns. Use when producing or reviewing acceptance criteria.
---

## Principles of a good acceptance criterion

- **One AC = one testable, atomic condition.** Don't bundle multiple rules into one bullet with "and."
- **Describes observable behavior/outcome, not implementation.** "The system reduces available stock by 1" — not "call `decrementStock()`."
- **Unambiguous.** No "should," "properly," "correctly," "handled appropriately" without a concrete, checkable definition — see the ambiguity red flags in `requirements-quality`.
- **Testable.** Someone should be able to write a pass/fail test directly from it without asking a follow-up question.
- **Complete.** Covers the happy path *and* the negative/edge conditions that are actually implied by the rule — not exhaustive fuzzing, just what the rule itself implies.
- **Independent where possible.** Each AC can be verified without needing another AC to be true first.
- **Traceable.** Every AC maps to a specific business rule from the analysis.

## Formats

### Plain / rule-oriented (default)

Short declarative statements, grouped under the business rule they support:

```
BR2 — Unregistered email shows the same generic message
AC2.1: Given an email not associated with any account, when a reset is requested, the system shows the same confirmation message as for a registered email.
AC2.2: Given the above, no reset email is sent.
```

### Given-When-Then (Gherkin) — optional

Use when the team does BDD, wants ACs directly reusable as test scenario skeletons, or the requirement is scenario-heavy (multiple named actors/paths). See the `gherkin-format` skill for full syntax and structure rules. Each AC becomes one `Scenario:`.

## Common anti-patterns to avoid

- Restating the requirement instead of specifying a testable condition.
- Baking UI implementation detail into a business-level AC ("the button turns blue") unless visual state is literally what's being specified.
- Conjunction smell — an "and" hiding two separate rules in one AC. Split it.
- A negative criterion with no defined system response ("the user cannot X") without saying what actually happens when they try.

## Producing ACs during analysis

1. Draft at least one AC per business rule identified in the analysis.
2. Default to the plain/rule-oriented format. Only switch to Gherkin if the user explicitly asked for it — see the System Analyst agent's format rule for exactly how that request is made.
3. Include at least one negative/edge AC per rule where a failure mode is plausible — not every rule needs one, but most do.
4. If you can't write a testable AC without inventing a threshold or value the requirement didn't give you, don't invent it — flag it under Open Questions instead.
