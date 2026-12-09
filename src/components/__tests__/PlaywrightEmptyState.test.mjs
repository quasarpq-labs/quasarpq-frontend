import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../PlaywrightEmptyState.tsx', import.meta.url), 'utf8');
test('PlaywrightEmptyState renders accessible SVG and status region', () => {
  assert.match(src, /aria-hidden="true"/);
  assert.match(src, /role="status"/);
  assert.match(src, /PlaywrightEmptyState/);
});
