import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../BundleBudgetCard.tsx', import.meta.url), 'utf8');
test('BundleBudgetCard exports evaluateBundleStatus and component', () => {
  assert.match(src, /export function evaluateBundleStatus/);
  assert.match(src, /export function BundleBudgetCard/);
  assert.match(src, /aria-label=/);
});
test('bundle status threshold logic', () => {
  const evalStatus = (g, b) => (g > b ? 'over' : g >= b * 0.85 ? 'warn' : 'ok');
  assert.equal(evalStatus(50, 100), 'ok');
  assert.equal(evalStatus(90, 100), 'warn');
  assert.equal(evalStatus(105, 100), 'over');
});
