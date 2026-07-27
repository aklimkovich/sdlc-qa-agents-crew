# SDLC QA Agents Crew — Boilerplate Repository

A reusable repo template for test engineering with GitHub Copilot in VS Code. It pairs a 10-agent pipeline (`.github/agents`) with the folders each stage of that pipeline actually reads from and writes to, so a feature's full paper trail — original ask, analysis, test design, automation plan, implemented tests, review, run history — lives in one versioned place instead of scattered across tickets, docs, and someone's local branch.

Verified against the current official docs: [Custom agents](https://code.visualstudio.com/docs/agent-customization/custom-agents), [Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills), [Prompt files](https://code.visualstudio.com/docs/agent-customization/prompt-files), [Subagents](https://code.visualstudio.com/docs/agents/subagents).

## Concept

The `.github/` folder is the actual product: custom agents that walk a requirement through review, analysis, test design, automation planning, three flavors of implementation (UI, API, performance), review, and reporting — each stage gated by a human clicking a handoff button, not run on autopilot. `docs/`, `tests/`, and `performance/` are where each stage's output lands. A `DEMO-001` example runs through every one of those folders so you can see the whole shape before you put a real requirement through it.

**Two ways to use this repo — pick based on whether this project needs automation:**

1. **Requirements & test design only.** Use just `.github/` and `docs/`. Run agents through Requirements Reviewer → System Analyst → Test Case Designer (and QA Lead for a design-only review). You get structured requirements, analysis, test cases, and checklists as the deliverable. Nothing to install, no code written — good for manual/exploratory QA work, or when automation lives in a different repo entirely.
2. **Full automation.** Everything above, plus Playwright (UI + API) and k6 (performance) actually implemented and runnable from this repo.

Nothing forces you into option 2. `tests/`, `performance/`, `package.json`, `playwright.config.ts`, and `tsconfig.json` are inert until you run `npm install`. Keep them dormant on a docs-only project, or delete them entirely if a given project will genuinely never need automation.

## How the pipeline flows

```mermaid
flowchart LR
  RR["Requirements Reviewer"] -->|APPROVED| SA["System Analyst"]
  SA -->|"Analysis + NFRs approved"| TCD["Test Case Designer"]
  TCD -->|Test cases + checklist| ATP["Automation Test Planner"]
  ATP -->|UI candidates| ATD["Automation Test Developer (UI)"]
  ATP -->|API candidates| APID["API Test Developer"]
  ATP -->|Performance candidates + NFR targets| PERF["Performance Test Engineer"]
  ATD --> QAL["QA Lead"]
  APID --> QAL
  PERF --> QAL
  QAL -->|APPROVED| TO["Test Ops"]
  QAL -->|"NEEDS REVISION (UI)"| ATD
  QAL -->|"NEEDS REVISION (API)"| APID
  QAL -->|"NEEDS REVISION (perf)"| PERF
  QAL -->|"NEEDS REVISION (healed patch)"| HEAL["Test Healer"]
  QAL -->|"NEEDS REVISION (design gap)"| TCD
  TO -->|"Selector/timing failure, flaky"| HEAL
  TO -->|"Assertion/environment failure"| ATD
  TO -->|API regression| APID
  TO -->|Threshold breach| PERF
  HEAL -->|Healed or unhealed — always reviewed| QAL
  HEAL -->|"Couldn't heal within guardrails"| ATD
```

Each arrow is a **handoff button**, not automatic delegation — a human looks at each artifact before the next stage starts. A feature doesn't always need all three developer lanes; the Automation Test Planner decides which apply. See *Optional: fully automated variant* at the bottom if you want a "fire and forget" version for a demo.

## Agents, slash commands, and where they read/write

| Stage | Agent | Slash command | Reads from | Writes to | Key skill(s) |
|---|---|---|---|---|---|
| 0 | *(none — human-authored)* | — | — | `docs/requirements/business/` | `requirements-quality` (for self-check before submitting) |
| 1 | Requirements Reviewer | `/review-requirement` | `docs/requirements/business/` | approval or blocking issues (in-chat) | `requirements-quality` |
| 2 | System Analyst | `/analyze-requirement` | `docs/requirements/business/` | `docs/requirements/analysis/` | `acceptance-criteria-authoring`, `gherkin-format` (opt-in) |
| 3 | Test Case Designer | `/design-test-cases` | `docs/requirements/analysis/` | `docs/test-design/test-cases/`, `docs/test-design/checklists/` | `test-design-techniques`, `gherkin-format` (opt-in) |
| 4 | Automation Test Planner | `/plan-automation` | `docs/test-design/test-cases/` | `docs/automation-plans/` | `playwright-standards` |
| 5a | Automation Test Developer | `/implement-ui-tests` | `docs/automation-plans/` | `tests/e2e/`, `tests/pages/` | `playwright-standards`, `automation-coding-standards` |
| 5b | API Test Developer | `/implement-api-tests` | `docs/automation-plans/` | `tests/api/` | `api-testing-playwright`, `automation-coding-standards` |
| 5c | Performance Test Engineer | `/implement-performance-tests` | `docs/automation-plans/` | `performance/k6/scripts/`, `performance/k6/scenarios/` | `k6-performance-testing` |
| 5d | Test Healer | `/heal-test` | a failing/flaky UI test (from Test Ops or on demand) | patched test in `tests/e2e/` (or: unhealed + handoff) | `self-healing-tests`, `playwright-standards` |
| 6 | QA Lead | `/review-qa` | test cases + all implemented test code, including healed patches | quality report (in-chat / PR comment) | `test-design-techniques`, `automation-coding-standards` |
| 7 | Test Ops | `/run-test-ops` | test runs + `test-history.jsonl` | run summary + updated `test-history.jsonl` | `test-analysis`, `test-reporting` |

Row 0 isn't an agent — it's a reminder that the original requirement is written by whoever raises it (PM/BA/stakeholder), directly into `docs/requirements/business/`. Everything from row 1 onward is agent-produced.

Each slash command's frontmatter pins `agent: <name>`, so typing it switches you to the right agent automatically — see `.github/prompts/*.prompt.md`. Each one also carries a fill-in-the-blanks template plus a worked example (using `${input:...}` placeholders VS Code prompts you for).

## Project structure

```
sdlc-qa-agents-crew/
├── .github/
│   ├── agents/                        10 custom agents — the pipeline itself
│   ├── skills/                        11 skills — standards each agent follows (ISTQB, Playwright, k6, AAA/DRY/SOLID, self-healing, acceptance criteria, Gherkin...)
│   └── prompts/                       10 slash-command starters, one per agent
├── docs/
│   ├── requirements/
│   │   ├── business/                  original requirements as received — DEMO-001 included
│   │   └── analysis/                  System Analyst output ("BA tech requirements")
│   ├── test-design/
│   │   ├── test-cases/                Test Case Designer output
│   │   └── checklists/                non-scripted sanity checklists
│   └── automation-plans/              Automation Test Planner output
├── tests/
│   ├── e2e/                           Playwright UI tests — demo-get-started.spec.ts included
│   ├── api/                           Playwright API tests (empty until /implement-api-tests is used)
│   ├── pages/                         Page Objects — HomePage.ts included
│   └── fixtures/                      shared fixtures / test data factories (empty)
├── performance/
│   └── k6/
│       ├── scripts/                   runnable k6 scripts — demo-smoke.js included
│       ├── scenarios/                 real load/stress/spike/soak scenario defs (empty until needed)
│       └── results/                   k6 JSON output (git-ignored)
├── optional-coordinator/              inactive fully-automated coordinator agent — see bottom section
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Setup — Core (no automation)

1. Copy this repo into your project (or use it as a template).
2. Open it in VS Code with GitHub Copilot Chat.
3. Gear icon → Agents/Skills/Prompts tabs in the Agent Customizations editor — confirm all 10 agents, 11 skills, and 10 prompts loaded with no errors.
4. Write your first real requirement into `docs/requirements/business/`, then run `/review-requirement`.

That's it — no Node, no Playwright, no k6 required for this path.

## Setup — Automation add-on

### 1. Install Node.js

Node 18+ (LTS recommended). Check with `node -v`; install from [nodejs.org](https://nodejs.org) or via `nvm` if missing.

### 2. Install project dependencies

```bash
npm install
```

Pulls in `@playwright/test` and `typescript` per `package.json`. Both are pinned to `"latest"` intentionally — your first `npm install` locks exact resolved versions into `package-lock.json`; pin them to specific numbers afterward if your team wants that.

### 3. Install Playwright browsers

```bash
npx playwright install
```

Downloads Chromium, Firefox, and WebKit — the three projects configured in `playwright.config.ts`. On a fresh Linux machine (including most CI images) you'll also want the OS-level dependencies:

```bash
npx playwright install --with-deps
```

### 4. Run the example test

```bash
npm test
```

or just the UI suite:

```bash
npm run test:e2e
```

This runs `tests/e2e/demo-get-started.spec.ts`, which implements `TC-DEMO-001-01` from `docs/test-design/test-cases/DEMO-001-test-cases.md` against the public Playwright docs site — it passes with zero configuration, no app of your own required. You should see 3 passes (chromium / firefox / webkit) in a few seconds.

View the HTML report:

```bash
npm run test:report
```

Open the spec file and the test case doc side by side once — each `test.step()` matches a numbered step in the test case on purpose. That mapping is the convention to keep for every test you add after this one.

### 5. Your first real feature

Once the example passes, swap in a real requirement and walk it through the slash commands in order: `/review-requirement` → `/analyze-requirement` → `/design-test-cases` → `/plan-automation` → `/implement-ui-tests` (and/or `/implement-api-tests`) → `/review-qa` → `/run-test-ops`. Set a `BASE_URL` (in a `.env` file, or your CI's environment config) once you're pointing at your own app instead of the public demo target.

## Choosing a format: plain vs. Gherkin

Two stages — System Analyst (for acceptance criteria) and Test Case Designer (for test cases) — can output either the pipeline's default plain-text format or Gherkin (Given/When/Then). **Plain is always the default.** You drive the choice yourself, in either of two ways:

1. **Via the slash command's format field** — `/analyze-requirement` has an "Acceptance criteria format" field, and `/design-test-cases` has a "Test case format" field. Type `gherkin` into either one; leave it blank for plain. This is the more reliable way since it's explicit and doesn't depend on the agent inferring intent.
2. **Just say so in chat** — if you're not using the slash command, tell the agent directly: *"use Gherkin format"* or *"write these as BDD scenarios."* Without that instruction, you get plain.

Nothing else changes based on format — the same traceability rules, the same review by QA Lead, the same downstream steps. Gherkin is a documentation format in this boilerplate, not a BDD test runner: even a Gherkin-formatted test case still gets implemented as ordinary Playwright code by the Automation Test Developer, which maps each `Given`/`When`/`Then`/`And` line to one `test.step()` — see the `gherkin-format` skill if you want to wire in an actual BDD runner (e.g. `playwright-bdd`) later, which this boilerplate doesn't set up by default.

**Example — same acceptance criterion, both formats, from `DEMO-001`:**

Plain (default):
```
AC1.1: Given a visitor on the homepage, when they click "Get started", then they land on
the Installation guide page.
```

Gherkin (when explicitly requested):
```gherkin
Scenario: Visitor reaches the Installation guide from the homepage
  Given a visitor is on the Playwright homepage
  When they click "Get started"
  Then they land on the Installation guide page
```

## Self-healing tests

UI tests break for two very different reasons: the feature actually changed (a real bug, or an intentional redesign), or the test's *mechanism* for finding/waiting on an element drifted (a locator that no longer matches, a race condition). The **Test Healer** agent (`/heal-test`) exists for the second category only — it repairs how a test finds things, never what it asserts, and Test Ops routes selector/timing failures and flaky tests to it automatically instead of straight back to the Automation Test Developer.

### 1. (Optional) Set up Playwright's own official Healer

```bash
npx playwright init-agents --loop=vscode
```

This generates Playwright's own Planner/Generator/Healer agent definitions, which inspect the current UI via accessibility-tree snapshots to find a working locator — Test Healer uses this for the raw diagnosis-and-patch mechanics when it's available. Requires VS Code 1.105+ (October 2025). Regenerate this command whenever you upgrade Playwright, since the tool definitions are version-specific. This step is optional — Test Healer works without it, just doing the diagnosis itself via `runCommands` instead.

### 2. Try it

```bash
/heal-test
```

Point it at a failing test name (or just ask it to look at the last failed run). It classifies the failure, and if it's selector or timing, proposes the smallest patch that fixes the mechanism — never the assertion. After 3 attempts it stops and escalates rather than looping.

### 3. The rule that matters most here

**A healed test is never self-approved.** Every patch — healed or not — goes to QA Lead, which now has a dedicated checklist for this: did the patch change what's asserted, does the new locator follow `playwright-standards`, and does it still trace to the same test case? A "self-healing" test suite that quietly narrows what it verifies just to stay green is worse than a red one — see the `self-healing-tests` skill for the full list of what's safe to auto-fix versus what always needs a human.

## Performance testing (k6)

### 1. Install k6

- **macOS:** `brew install k6`
- **Windows:** `choco install k6` (or `winget install k6`)
- **Linux (Debian/Ubuntu):**
  ```bash
  sudo gpg -k
  sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6ACFD4D
  echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
  sudo apt-get update
  sudo apt-get install k6
  ```
  Or download a binary directly — see the official [k6 installation docs](https://k6.io/docs/get-started/installation/) if you'd rather not add a package repo.
- Confirm with `k6 version`.

### 2. Run the example smoke script

```bash
npm run perf:smoke
```

or directly:

```bash
k6 run performance/k6/scripts/demo-smoke.js
```

This runs 1 virtual user for 10 seconds against the Playwright docs homepage and checks for `status 200` plus a basic threshold. It exists to prove k6 is installed and working — the same job the Playwright example does for that setup. **It is not a load test**, and it's safe to run as-is.

### 3. Writing a real performance test

Don't write one until a requirement actually has a measurable NFR (response time, throughput, concurrency) captured in `docs/requirements/analysis/<REQ-ID>-analysis.md` — see the System Analyst agent and the `k6-performance-testing` skill; "should be fast" doesn't count. Then use `/implement-performance-tests`, and get environment approval before running anything beyond a smoke pass. The Performance Test Engineer and Test Ops agents both enforce this in their rules, but it's worth knowing why by hand: an unapproved load test against a shared environment can cause a real outage, not just a bad test result.

## Traceability conventions

- Requirement IDs: `REQ-<number>` (or your own ticket ID — `DEMO-001` in the shipped example).
- Test case IDs: `TC-<requirement-id>-<sequence>`, e.g. `TC-DEMO-001-01`.
- One file per requirement per stage folder, named `<ID>-<short-slug>.md` (e.g. `DEMO-001-get-started-link.md`, `DEMO-001-analysis.md`, `DEMO-001-test-cases.md`).
- The ID carries all the way through: business requirement → analysis → test case → automation plan → the `test.step()` text and comments in the actual spec file → the k6 script's comments, if performance applies. If you can't trace a test back to an ID this way, that's a sign a stage got skipped.

## Optional: fully automated variant

VS Code also supports a **coordinator + subagent** pattern where one orchestrator agent calls the others automatically via the `agent` tool, no manual handoff clicks. It's built and ready in [`optional-coordinator/qa-pipeline-coordinator.agent.md`](./optional-coordinator/qa-pipeline-coordinator.agent.md) — **not** copied into `.github/agents/` yet, so it won't show up or run until you move it there yourself for a demo. It fans out to all three developer lanes, routes UI selector/timing failures through Test Healer before Automation Test Developer, includes retry caps and escalation rules so it doesn't loop forever if a stage keeps failing, and refuses to auto-run a real (non-smoke) performance test without environment approval.
