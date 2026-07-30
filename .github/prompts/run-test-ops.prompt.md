---
description: Kick off a Test Ops run with a well-structured example input.
name: run-test-ops
argument-hint: "scope: which suites to run"
agent: Test Ops
---

Run the approved suite(s) for this feature and produce the summary.

## Scope

**Suites to run:** ${input:suites:e.g. "regression + critical-path" or "full suite"}

**Include performance run:** ${input:includePerf:yes/no — only "yes" if environment approval is confirmed}

**Notify:** ${input:notify:chat / email / both — note this still needs an MCP or webhook wired in per the agent's rules}

---

### Example of a well-structured input (for reference)

**Suites to run:** regression + critical-path (password-reset feature)

**Include performance run:** yes — approved for `staging-perf`

**Notify:** chat only for now

Now run the process defined in your instructions and produce the smart summary using the test-reporting skill's template.
