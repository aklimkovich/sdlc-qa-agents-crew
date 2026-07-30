---
description: Kick off a Test Ops run with a well-structured example input.
argument-hint: "scope: which suites to run"
---

Run the approved suite(s) for this feature and produce the summary, using the `test-ops` subagent.

If arguments were passed to this command, treat them as the scope; otherwise fill in the template below before sending.

## Scope

**Suites to run:** [e.g. "regression + critical-path" or "full suite"]

**Include performance run:** [yes/no — only "yes" if environment approval is confirmed]

**Notify:** [chat / email / both — note this still needs an MCP or webhook wired in per the agent's rules]

$ARGUMENTS

---

### Example of a well-structured input (for reference)

**Suites to run:** regression + critical-path (password-reset feature)

**Include performance run:** yes — approved for `staging-perf`

**Notify:** chat only for now

Now delegate to the `test-ops` subagent, using the process defined in its own instructions, and produce the smart summary using the test-reporting skill's template.
