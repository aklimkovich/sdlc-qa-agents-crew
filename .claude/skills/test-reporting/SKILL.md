---
name: test-reporting
description: Guidance for computing run statistics, comparing against historical runs, and producing a short chat/email summary from functional and performance test results. Use when analyzing a completed test run or preparing a status report.
---

## Metrics to compute per run — functional (UI + API)

- Total / Passed / Failed / Skipped / Flaky (passed only after retry)
- Pass rate (%)
- Total duration and the slowest N tests
- New failures vs. the previous run (regressions — a test that was green last run and is red now)
- Tests that are flaky across the last several runs, not just this one

## Metrics to compute per run — performance (if a k6 run was included)

- Pass/fail against each defined threshold (don't invent a verdict — report exactly what the threshold said)
- p95/p99 latency, error rate, throughput
- Trend vs. the previous performance run and the rolling average — a run that still passes thresholds but shows rising latency is worth surfacing, not just silently marked green

## Historical comparison

Keep a lightweight append-only history (e.g. one JSON line per run: date, commit/branch, pass rate, failed test IDs, duration). Compare the current run against:

- The immediately previous run (did anything newly break?)
- A rolling average of the last 7 runs (is pass rate trending down even without a single dramatic failure?)

A test that fails intermittently across multiple entries in the history — not just once — is flaky, not "unlucky." Flag it separately from real regressions.

## Smart summary template (chat/email)

Keep the message short enough to read in 15 seconds. Full detail belongs in the linked report, not the message.

```
[Project] Test Run — <date> — <pass rate>% (<passed>/<total>)
Trend: <up/down/flat> vs last run · <up/down/flat> vs 7-run average

Top failures:
- <test name> — <one-line root cause classification>
- <test name> — <one-line root cause classification>

Flaky (watch list): <test names, or "none">

Performance: <PASS/FAIL against thresholds, or "not run this cycle">
- p95 latency: <value> (threshold <value>)
- Error rate: <value> (threshold <value>)
- Trend: <up/down/flat> vs last performance run

Full report: <link>
Suggested next action: <e.g. "no action needed" / "route to API Test Developer — 2 regressions" / "route to Performance Test Engineer — p95 threshold breached">
```

Omit the Performance block entirely if no performance run happened this cycle — don't print an empty section.

## Rules

- Never bury a regression or a threshold breach in a wall of stats — lead with it.
- If nothing changed and everything's green, say that in one line and stop; don't pad a good result to look thorough.
- Root cause classification per functional failure should be one line (selector/timing/assertion/environment, per the `test-analysis` skill) — the full analysis is a separate handoff, not part of the summary.
- A performance run that passes thresholds but trends worse than the rolling average still gets a mention — "passing" and "healthy" aren't always the same thing.
