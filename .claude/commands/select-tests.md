---
description: Kick off CI Test Selector with a well-structured example input to review a diff's test selection.
argument-hint: diff or selection.json output to review
---

Review the test selection for the following change, using the `ci-test-selector` subagent.

If arguments were passed to this command, treat them as the change to review; otherwise fill in the template below before sending.

## Change to Review

**Selection script output (if available):** [Paste the JSON from the last CI run's selection.json, or leave blank if reviewing before pushing]

**Changed files (if not using selection.json):** [List the files changed, one per line]

**Context (optional):** [What's this change about? A one-line description helps judge coverage gaps]

$ARGUMENTS

---

### Example of a well-structured input (for reference)

**Selection script output:**
```json
{
  "changedFiles": ["tests/pages/HomePage.ts"],
  "mode": "full",
  "reason": "A shared/config file changed — see FULL_SUITE_TRIGGERS in this script.",
  "files": []
}
```

**Context:** Added a new locator to HomePage for an upcoming nav change; full suite already triggered by the fixture-change rule, just confirming that's the right call and nothing extra is needed.

Now delegate to the `ci-test-selector` subagent, using the process in its own instructions — confirm or expand the selection, and flag any coverage gap found rather than assuming the diff is fully covered.
