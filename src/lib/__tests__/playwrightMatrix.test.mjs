import test from 'node:test';
import assert from 'node:assert/strict';
function evaluatePlaywrightMatrix(jobs) {
  const totalPassed = jobs.reduce((s, j) => s + j.passed, 0);
  const totalFailed = jobs.reduce((s, j) => s + j.failed, 0);
  return { allPassed: jobs.length > 0 && totalFailed === 0, totalPassed, totalFailed, browsers: jobs.map((j) => j.browser) };
}
test('matrix passes when all browsers have zero failures', () => {
  const r = evaluatePlaywrightMatrix([
    { browser: 'chromium', passed: 10, failed: 0 },
    { browser: 'firefox', passed: 10, failed: 0 },
  ]);
  assert.equal(r.allPassed, true);
  assert.equal(r.totalPassed, 20);
});
test('matrix fails if any browser fails', () => {
  const r = evaluatePlaywrightMatrix([{ browser: 'webkit', passed: 8, failed: 2 }]);
  assert.equal(r.allPassed, false);
  assert.equal(r.totalFailed, 2);
});
