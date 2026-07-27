---
description: Kick off a Test Case Designer pass with a well-structured example input.
name: design-test-cases
argument-hint: [functional analysis text]
agent: Test Case Designer
---

Design test cases and a checklist from the following functional analysis.

## Functional Analysis

${input:analysis:Paste the System Analyst's full output here — Feature Summary, Business Rules, Acceptance Criteria, Data & State, Flows, Edge Cases, NFRs, Traceability Map}

**Test case format:** ${input:tcFormat:"plain" (default) or "gherkin" — leave blank for plain}

---

### Example of a well-structured input (for reference)

**Feature Summary:** Users can request a password reset link by email and set a new password within a 30-minute window.

**Business Rules:**
1. Reset link valid for 30 minutes (REQ-1042-AC1)
2. Unregistered email shows the same generic message (REQ-1042-AC2)
3. Expired/used link shows an explicit error (REQ-1042-AC3)

**Acceptance Criteria:** AC1.1: Given a valid reset request, the link expires exactly 30 minutes after issuance. AC2.1: Given an unregistered email, the same confirmation message is shown as for a registered email.

**Data & State:** `reset_token` (hash, expiry, used flag) persisted per request, invalidated on use or expiry.

**Flows:** Main — request → email → click → reset. Error — expired link, reused link, unregistered email.

**Traceability Map:** BR1→AC1, BR2→AC2, BR3→AC3

**Test case format:** plain

Now design the test cases using the technique menu and template defined in your instructions. Use the format specified above — if the field was left blank, use the plain template (default); switch to Gherkin scenarios per the `gherkin-format` skill only if "gherkin" was specified.
