# performance/k6/scenarios

Empty on purpose. This is where real load/stress/spike/soak test *scenario definitions* go once a feature actually has a measurable NFR — see `docs/requirements/analysis/<REQ-ID>-analysis.md` for where that NFR gets captured, and `.github/skills/k6-performance-testing/SKILL.md` for how to turn it into `stages` + `thresholds`.

`performance/k6/scripts/demo-smoke.js` is the only script that ships by default — it's a smoke test proving the k6 setup works, not a real performance test.
