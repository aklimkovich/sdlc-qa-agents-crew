---
description: Kick off a Requirements Reviewer pass with a well-structured example input.
name: review-requirement
argument-hint: [requirement or user story text]
agent: Requirements Reviewer
---

Review the following requirement before it goes to the System Analyst.

## Requirement

**Title:** ${input:title:e.g. "Password reset via email"}

**Description:** ${input:description:Paste the raw requirement / user story text here}

**Acceptance Criteria (if any):** ${input:acceptanceCriteria:Paste as given, even if incomplete — that's what you're here to judge}

**Source:** ${input:source:Jira ticket / doc link / stakeholder name, optional}

---

### Example of a well-structured input (for reference)

**Title:** Password reset via email

**Description:** As a registered user who forgot their password, I want to request a password reset link by email, so that I can regain access to my account without contacting support.

**Acceptance Criteria:**
- Given a registered email, when the user requests a reset, a reset link is emailed within 2 minutes and expires after 30 minutes.
- Given an unregistered email, the system shows the same generic confirmation message (no account enumeration).
- Given an expired or already-used link, the user sees an explicit "link expired" message and can request a new one.

**Source:** JIRA-1042

Now review using the checklist and output format defined in your instructions.
