import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../CspResponsiveGrid.tsx', import.meta.url), 'utf8');
test('CspResponsiveGrid uses mobile-first Tailwind grid breakpoints', () => {
  assert.match(src, /grid-cols-1/);
  assert.match(src, /sm:grid-cols-2/);
  assert.match(src, /lg:grid-cols-3/);
});
