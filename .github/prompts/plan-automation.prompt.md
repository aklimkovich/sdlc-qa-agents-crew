---
description: Kick off an Automation Test Planner pass with a well-structured example input.
name: plan-automation
argument-hint: [test cases + checklist text]
agent: Automation Test Planner
---

Build the automation strategy and plan from the following test cases.

## Test Cases & Checklist

${input:testCases:Paste the Test Case Designer's full output — test cases with IDs, priorities, and the checklist}

---

### Example of a well-structured input (for reference)

**Test Cases:**
- TC-1042-01 (P1, Happy Path): Registered user requests reset → email sent within 2 min
- TC-1042-02 (P1, Negative): Unregistered email → same generic message shown
- TC-1042-03 (P2, Boundary): Link used at exactly 30:00 → treated as expired
- TC-1042-04 (P2, Edge): Reset link reused after successful reset → explicit error

**Checklist:** Rate limiting on repeated requests; email deliverability sanity check; accessibility of the reset form.

Now produce the plan using the process and output format defined in your instructions — decide UI vs API vs performance per candidate, and don't propose a performance candidate without a traceable NFR.
