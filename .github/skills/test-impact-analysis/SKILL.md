---
name: test-impact-analysis
description: How to map a code change (git diff) to the tests that actually need to run instead of the full suite — direct mapping, tag-based mapping, dependency-graph mapping, and full-suite safety-net rules. Use when deciding which tests CI should run for a given change.
---

## Why not just run everything every time

Running the full suite on every push is safe but slow, and slow CI either makes people wait or makes them start ignoring it. The goal isn't skipping tests to go faster and hoping for the best — it's running the tests that could plausibly be affected by *this specific diff*, every time, with a safety net for when that mapping isn't confident.

## Mapping strategies, in order of confidence

1. **Direct/co-located mapping** — a changed test file maps to itself. Highest confidence, cheapest to compute: if `tests/e2e/password-reset.spec.ts` changed, run it.
2. **Tag-based mapping** — test cases and their automated tests carry a feature/area tag (this repo's traceability IDs, e.g. `TC-1042-*`, already function as this). A changed file under a feature's docs/automation-plan path maps to that feature's tagged tests.
3. **Dependency-graph mapping** — a changed shared file (a fixture, a utility, a Page Object base class) potentially affects everything that imports it, transitively. Use `search/usages` to walk this rather than guessing — and treat "I'm not sure what this affects" as a real answer, not a reason to skip.
4. **Full-suite fallback** — not a judgment call, a fixed rule: trigger a full run regardless of diff size when `package.json`/the lockfile changes, `playwright.config.ts` changes, anything under `tests/fixtures/` or `tests/pages/` changes, or the CI workflow itself changes. These are exactly the cases where "it's probably fine" has the highest blast radius if wrong.

## Safety net

Even with a confident selection, always include the `smoke`-tagged suite — a fast, high-value regression check that costs little to run on every push regardless of what changed.

## What's scripted vs. what needs the agent

The mechanical mapping (rules 1–4 above) is implemented as a deterministic script (`scripts/select-tests.mjs`) that runs in CI — no LLM call needed for the common case, so selection stays fast, reproducible, and free, the same way tools like Nx's affected-graph or Turborepo do it. The **CI Test Selector** agent's job is the part a script can't do well:

- Judging whether a change to a shared/ambiguous file plausibly warrants expanding beyond what the script's blunt "shared file changed → full suite" rule already covers, or narrowing it once the codebase has enough real usage data to be more precise.
- Deciding when "we have no test for this changed behavior" should actually block, not just pass silently because nothing matched a rule.
- Reviewing and maintaining the mapping/tag conventions as the codebase evolves.

Route to the agent when the script reports `low-confidence` or when reviewing a diff before pushing — not on every single run, since that would defeat the point of having a fast deterministic path for the common case.
