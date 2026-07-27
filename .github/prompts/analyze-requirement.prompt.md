---
description: Kick off a System Analyst pass with a well-structured example input.
name: analyze-requirement
argument-hint: [approved requirement text]
agent: System Analyst
---

Produce the functional analysis for the following approved requirement.

## Approved Requirement

${input:requirement:Paste the requirement that passed Requirements Reviewer, including its acceptance criteria}

**Requirements Reviewer notes (if available):** ${input:reviewerNotes:Paste the Requirements Reviewer's approval notes here — optional, but recommended for traceability}

**Acceptance criteria format:** ${input:acFormat:"plain" (default) or "gherkin" — leave blank for plain}

---

### Example of a well-structured input (for reference)

**Approved Requirement:** Password reset via email (JIRA-1042) — [paste the full requirement text and acceptance criteria here]

**Reviewer Notes:** APPROVED FOR ANALYSIS. No blocking issues. Minor: confirm rate limit behavior for repeated reset requests during analysis.

**Acceptance criteria format:** plain

Now produce the analysis using the process and output format defined in your instructions. Use the acceptance criteria format specified above — if the field was left blank, use plain (default); write ACs per the `acceptance-criteria-authoring` skill, and per `gherkin-format` only if "gherkin" was specified. Capture Non-Functional Requirements explicitly, with a measurable target or an Open Question if none was given.
