---
description: Kick off CI Test Selector with a well-structured example input to review a diff's test selection.
name: select-tests
argument-hint: diff or selection.json output to review
agent: CI Test Selector
---

Review the test selection for the following change.

## Change to Review

**Selection script output (if available):** ${input:selectionOutput:Paste the JSON from the last CI run's selection.json, or leave blank if reviewing before pushing}

**Changed files (if not using selection.json):** ${input:changedFiles:List the files changed, one per line}

**Context (optional):** ${input:context:What's this change about? A one-line description helps judge coverage gaps}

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

Now review using the process in your instructions — confirm or expand the selection, and flag any coverage gap you find rather than assuming the diff is fully covered.
