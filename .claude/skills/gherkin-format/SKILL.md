---
name: gherkin-format
description: Gherkin syntax and structure best practices (Feature/Scenario/Given-When-Then, Scenario Outline, Background). Use when producing acceptance criteria or test cases in Gherkin/BDD style — an opt-in alternative to this pipeline's default plain-text formats.
---

## Structure

```gherkin
Feature: <feature name>
  <optional short description>

  Background:
    Given <shared setup for every scenario below>

  Scenario: <short, specific title — the "what", not the "how">
    Given <initial context/state>
    When <the action/event>
    Then <the observable outcome>
    And <additional outcome, if needed>

  Scenario Outline: <title>
    Given <context>
    When I submit "<input>"
    Then I see "<result>"

    Examples:
      | input | result |
      | ...   | ...    |
```

## Writing rules

- **Given** = state/context before the action, not an action itself.
- **When** = exactly one action/event per scenario. If a scenario needs two `When` steps, it's probably two scenarios.
- **Then** = an observable outcome, phrased as a fact — not a UI interaction.
- Steps are **declarative** ("Given the user is logged in"), not imperative/UI-mechanical ("Given I click the login button, type the password, and click submit"). The mechanical detail belongs in the automation, not the scenario.
- Reuse step phrasing across scenarios where the same precondition/action recurs — consistent wording matters more here than elsewhere, since these lines often double as literal `test.step()` text later.
- One scenario = one rule/path. Don't cram a happy path plus three edge cases into one scenario with a wall of `And`s.
- Use `Scenario Outline` + `Examples` for the same flow repeated with different data (equivalence classes / boundary values) instead of copy-pasting near-identical scenarios.

## Where this is used in this pipeline

- **System Analyst** — acceptance criteria can be written as `Scenario:` blocks instead of plain bullets. See `acceptance-criteria-authoring` for when that's the right call.
- **Test Case Designer** — test cases can be written as Gherkin scenarios instead of the ID/Steps/Expected-Result template. Each `Scenario:` still needs an ID, priority, and traceability reference — carry them as a comment or tag above the scenario, e.g. `# TC-1042-01, P1, traces to BR2`.
- **Automation Test Developer** — if a test case arrives in Gherkin, map each `Given`/`When`/`Then`/`And` line to one `test.step()`, in order. That preserves this repo's traceability convention (test.step ↔ test case step) regardless of which format the test case was written in. This boilerplate does not wire in a BDD test runner (e.g. `playwright-bdd`, Cucumber) by default — Gherkin here is a documentation format that still compiles down to plain Playwright Test code, not literal executable step definitions, unless a project deliberately adds that tooling.

## This format is opt-in, not default

The default output in this pipeline is the plain template (bullets for ACs, ID/Steps/Expected-Result for test cases). Use Gherkin only when it's explicitly requested — see the System Analyst and Test Case Designer agents' format rules, and the README's "Choosing a format" section, for exactly how to ask for it.
