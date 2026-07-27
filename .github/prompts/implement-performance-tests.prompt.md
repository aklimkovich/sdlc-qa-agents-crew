---
description: Kick off Performance Test Engineer with a well-structured example input.
name: implement-performance-tests
argument-hint: [automation plan text, performance candidates + NFR]
agent: Performance Test Engineer
---

Implement the k6 performance tests for the following automation plan.

## Automation Plan (Performance Candidates)

${input:plan:Paste the Automation Test Planner's Performance Test Types & Thresholds section, including the NFR source and environment approval status}

---

### Example of a well-structured input (for reference)

**Performance Candidate:** Password reset email dispatch endpoint

**NFR source:** REQ-1042 NFR — "reset link emailed within 2 minutes for 95% of requests, at 100 concurrent users"

**Test type:** Load

**Thresholds:** `http_req_duration` p(95)<2000ms scoped to the dispatch step; `http_req_failed` rate<1%

**Environment approval:** Approved for `staging-perf`, NOT approved for production

Now implement following the k6-performance-testing skill — run a smoke pass first, and do not run a full load pass without confirmed environment approval.
