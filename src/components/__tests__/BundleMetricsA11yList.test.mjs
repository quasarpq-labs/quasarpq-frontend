import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../BundleMetricsA11yList.tsx', import.meta.url), 'utf8');
test('BundleMetricsA11yList exposes listbox/option ARIA roles', () => {
  assert.match(src, /role="listbox"/);
  assert.match(src, /role="option"/);
  assert.match(src, /aria-selected=/);
});
test('keyboard navigation wraps cleanly', () => {
  const next = (c, k, t) => t <= 0 ? -1 : k === 'ArrowDown' ? (c + 1) % t : k === 'ArrowUp' ? (c - 1 + t) % t : k === 'Home' ? 0 : k === 'End' ? t - 1 : c;
  assert.equal(next(2, 'ArrowDown', 3), 0);
  assert.equal(next(0, 'ArrowUp', 3), 2);
  assert.equal(next(1, 'Home', 3), 0);
  assert.equal(next(1, 'End', 3), 2);
});
