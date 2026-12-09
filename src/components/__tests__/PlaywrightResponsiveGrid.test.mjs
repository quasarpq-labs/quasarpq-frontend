import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../PlaywrightResponsiveGrid.tsx', import.meta.url), 'utf8');
test('PlaywrightResponsiveGrid uses responsive Tailwind breakpoints', () => {
  assert.match(src, /grid-cols-1/);
  assert.match(src, /sm:grid-cols-2/);
  assert.match(src, /lg:grid-cols-3/);
});
