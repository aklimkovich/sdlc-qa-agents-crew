---
name: k6-performance-testing
description: Best practices for load, stress, and performance testing with k6.io — test types, thresholds, scripting patterns, environment safety, and result interpretation. Use when planning, writing, or reviewing k6 performance tests.
---

## Test types — pick based on the NFR being verified

- **Smoke** — 1–2 VUs, short duration: confirms the script and environment work before a real run. Always run this before anything bigger.
- **Load** — expected normal/peak traffic, sustained: confirms the system meets its SLA under expected conditions.
- **Stress** — beyond expected peak, ramping up: finds the breaking point and how the system fails.
- **Spike** — sudden sharp increase then drop: confirms recovery behavior.
- **Soak** — moderate load sustained for a long duration: finds memory leaks/degradation over time.

## Scripting patterns

- Use `scenarios` with an explicit `executor` (`ramping-vus`, `constant-arrival-rate`, etc.) rather than the bare top-level `vus`/`duration` shortcut once you have more than one test type — makes intent explicit and scenarios composable.
- Use `stages` to ramp up, hold, ramp down — never jump straight to peak VUs; that tests a cold start, not sustained behavior.
- Parameterize test data per VU/iteration (unique users/IDs) — reusing one data set skews caching and hides real contention.
- Use `setup()`/`teardown()` for one-time environment prep, not per-VU logic.

## Checks vs. thresholds — know the difference

- `check()` records pass/fail per request but does **not** fail the run by itself.
- `thresholds` are the actual pass/fail gate (e.g. `http_req_duration: ['p(95)<500']`, `http_req_failed: ['rate<0.01']`) — every performance test needs thresholds tied to a real NFR/SLA target, not just an eyeballed summary.
- If there's no measurable SLA from the functional analysis (response time, error rate, throughput), get that number before writing thresholds — "should be fast" is not a threshold, it's the ambiguity the `requirements-quality` skill already flags upstream.

## Pacing & realism

- Add `sleep()` between actions to mimic real user think-time — a script with no sleep tests raw throughput, not realistic user load, unless raw throughput is specifically the goal.
- Reflect the real traffic mix (ratio of read vs write endpoints) rather than hammering one endpoint in isolation, unless isolating that endpoint is the point of the test.

## Environment safety

- Never point a load or stress test at a shared staging or production environment without explicit sign-off — get environment approval before the run and record it in the test output.
- Prefer a dedicated, production-sized performance environment, or clearly document the scaling difference when interpreting results.

## Result interpretation

- Judge against the threshold, not against "feels okay." A run that passes thresholds but shows rising latency within the run (soak) is still a finding worth reporting.
- p95/p99 latency matters more than the average — the average hides the tail real users experience.
- Correlate error-rate spikes with VU ramp points: a step-function jump usually means a capacity limit, a gradual rise usually means a resource leak.

## Output

- Run with `--out json=results.json` (or the project's configured output) so Test Ops can parse structured results instead of scraping the terminal summary.
