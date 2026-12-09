import test from 'node:test';
import assert from 'node:assert/strict';
function evaluateChunkBudgets(chunks) {
  const results = chunks.map((c) => {
    const excessBytes = Math.max(0, c.gzipBytes - c.maxGzipBytes);
    const utilizationPct = c.maxGzipBytes > 0 ? Math.round((c.gzipBytes / c.maxGzipBytes) * 1000) / 10 : 100;
    return { name: c.name, passed: excessBytes === 0, utilizationPct, excessBytes };
  });
  return { allPassed: results.every((r) => r.passed), results };
}
test('within budget passes', () => {
  const r = evaluateChunkBudgets([{ name: 'main', gzipBytes: 42000, maxGzipBytes: 60000 }]);
  assert.equal(r.allPassed, true);
  assert.equal(r.results[0].utilizationPct, 70);
});
test('over budget fails with exact excess', () => {
  const r = evaluateChunkBudgets([{ name: 'vendor', gzipBytes: 95000, maxGzipBytes: 80000 }]);
  assert.equal(r.allPassed, false);
  assert.equal(r.results[0].excessBytes, 15000);
});
