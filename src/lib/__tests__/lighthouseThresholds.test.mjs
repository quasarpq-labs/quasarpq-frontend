import test from 'node:test';
import assert from 'node:assert/strict';
function checkLighthouseThresholds(scores, min = { performance: 90, accessibility: 95, bestPractices: 95, seo: 90 }) {
  const failures = [];
  for (const k of Object.keys(min)) {
    if (scores[k] < min[k]) failures.push(`${k}: ${scores[k]} < ${min[k]}`);
  }
  return { passed: failures.length === 0, failures };
}
test('passes when all scores meet threshold', () => {
  const r = checkLighthouseThresholds({ performance: 94, accessibility: 98, bestPractices: 100, seo: 95 });
  assert.equal(r.passed, true);
  assert.equal(r.failures.length, 0);
});
test('flags low performance and accessibility', () => {
  const r = checkLighthouseThresholds({ performance: 82, accessibility: 90, bestPractices: 96, seo: 92 });
  assert.equal(r.passed, false);
  assert.equal(r.failures.length, 2);
});
