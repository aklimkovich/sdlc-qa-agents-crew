---
description: Kick off an Automation Test Planner pass with a well-structured example input.
argument-hint: test cases + checklist text
---

Build the automation strategy and plan from the following test cases, using the `automation-test-planner` subagent.

If arguments were passed to this command, treat them as the test cases; otherwise fill in the template below before sending.

## Test Cases & Checklist

[Paste the test-case-designer subagent's full output — test cases with IDs, priorities, and the checklist]

$ARGUMENTS

---

### Example of a well-structured input (for reference)

**Test Cases:**
- TC-1042-01 (P1, Happy Path): Registered user requests reset → email sent within 2 min
- TC-1042-02 (P1, Negative): Unregistered email → same generic message shown
- TC-1042-03 (P2, Boundary): Link used at exactly 30:00 → treated as expired
- TC-1042-04 (P2, Edge): Reset link reused after successful reset → explicit error

**Checklist:** Rate limiting on repeated requests; email deliverability sanity check; accessibility of the reset form.

Now delegate to the `automation-test-planner` subagent, using the process and output format defined in its own instructions — decide UI vs API vs performance per candidate, and don't propose a performance candidate without a traceable NFR.
