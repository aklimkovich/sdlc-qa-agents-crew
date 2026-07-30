---
description: Kick off a System Analyst pass with a well-structured example input.
argument-hint: approved requirement text
---

Produce the functional analysis for the following approved requirement, using the `system-analyst` subagent.

If arguments were passed to this command, treat them as the approved requirement; otherwise fill in the template below before sending.

## Approved Requirement

[Paste the requirement that passed requirements-reviewer, including its acceptance criteria]

**Requirements Reviewer notes (if available):** [Paste the requirements-reviewer subagent's approval notes here — optional, but recommended for traceability]

**Acceptance criteria format:** ["plain" (default) or "gherkin" — leave blank for plain]

$ARGUMENTS

---

### Example of a well-structured input (for reference)

**Approved Requirement:** Password reset via email (JIRA-1042) — [paste the full requirement text and acceptance criteria here]

**Reviewer Notes:** APPROVED FOR ANALYSIS. No blocking issues. Minor: confirm rate limit behavior for repeated reset requests during analysis.

**Acceptance criteria format:** plain

Now delegate to the `system-analyst` subagent, using the process and output format defined in its own instructions. Use the acceptance criteria format specified above — if left blank, use plain (default); write ACs per the `acceptance-criteria-authoring` skill, and per `gherkin-format` only if "gherkin" was specified. Capture Non-Functional Requirements explicitly, with a measurable target or an Open Question if none was given.
