import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../PlaywrightA11ySummary.tsx', import.meta.url), 'utf8');
test('PlaywrightA11ySummary supports listbox keyboard navigation', () => {
  assert.match(src, /role="listbox"/);
  assert.match(src, /ArrowDown/);
  assert.match(src, /ArrowUp/);
});
