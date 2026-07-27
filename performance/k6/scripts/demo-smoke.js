import http from 'k6/http';
import { check, sleep } from 'k6';

/**
 * Smoke test only — 1 VU, 10 seconds. Safe to run against any public target,
 * including this one (Playwright's own docs site).
 *
 * This is deliberately NOT a load/stress test. DEMO-001 has no performance NFR
 * (see docs/requirements/analysis/DEMO-001-analysis.md), so per the
 * k6-performance-testing skill there's no real threshold to test against — this
 * script exists purely to prove the k6 setup works, the same way
 * tests/e2e/demo-get-started.spec.ts proves the Playwright setup works.
 *
 * A real performance test needs: a measurable NFR from the System Analyst, an
 * approved environment (never run load/stress against production or a shared
 * environment without sign-off), and thresholds traced to that NFR — see the
 * Performance Test Engineer agent for the full rules.
 */
export const options = {
  vus: 1,
  duration: '10s',
  thresholds: {
    http_req_duration: ['p(95)<1000'], // smoke-level sanity check, not a real SLA
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const res = http.get('https://playwright.dev/');

  check(res, {
    'status is 200': (r) => r.status === 200,
    'homepage mentions Playwright': (r) => r.body.includes('Playwright'),
  });

  sleep(1); // think-time between iterations — see the k6-performance-testing skill
}
