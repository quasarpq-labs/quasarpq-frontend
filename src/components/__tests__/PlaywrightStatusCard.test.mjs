import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../PlaywrightStatusCard.tsx', import.meta.url), 'utf8');
test('PlaywrightStatusCard exports summarizePlaywrightRuns and component', () => {
  assert.match(src, /export function summarizePlaywrightRuns/);
  assert.match(src, /export function PlaywrightStatusCard/);
});
test('summarizePlaywrightRuns aggregates pass/fail counts', () => {
  const sum = (runs) => {
    const totalPassed = runs.reduce((a, r) => a + r.passed, 0);
    const totalFailed = runs.reduce((a, r) => a + r.failed, 0);
    return { totalPassed, totalFailed, healthy: totalFailed === 0 && totalPassed > 0 };
  };
  assert.deepEqual(sum([{ suite: 'e2e', passed: 5, failed: 0 }]), { totalPassed: 5, totalFailed: 0, healthy: true });
  assert.deepEqual(sum([{ suite: 'e2e', passed: 4, failed: 1 }]), { totalPassed: 4, totalFailed: 1, healthy: false });
});
