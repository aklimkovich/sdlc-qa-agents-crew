---
description: Kick off a Requirements Reviewer pass with a well-structured example input.
argument-hint: requirement or user story text
---

Review the following requirement before it goes to the System Analyst, using the `requirements-reviewer` subagent.

If arguments were passed to this command, treat them as the requirement text and fill in what you can infer; otherwise fill in the template below before sending.

## Requirement

**Title:** [e.g. "Password reset via email"]

**Description:** [Paste the raw requirement / user story text here]

**Acceptance Criteria (if any):** [Paste as given, even if incomplete — that's what's being judged]

**Source:** [Jira ticket / doc link / stakeholder name, optional]

$ARGUMENTS

---

### Example of a well-structured input (for reference)

**Title:** Password reset via email

**Description:** As a registered user who forgot their password, I want to request a password reset link by email, so that I can regain access to my account without contacting support.

**Acceptance Criteria:**
- Given a registered email, when the user requests a reset, a reset link is emailed within 2 minutes and expires after 30 minutes.
- Given an unregistered email, the system shows the same generic confirmation message (no account enumeration).
- Given an expired or already-used link, the user sees an explicit "link expired" message and can request a new one.

**Source:** JIRA-1042

Now delegate to the `requirements-reviewer` subagent, which will review using the checklist and output format defined in its own instructions.
