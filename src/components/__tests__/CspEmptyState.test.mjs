import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../CspEmptyState.tsx', import.meta.url), 'utf8');
test('CspEmptyState renders shield icon and status role', () => {
  assert.match(src, /aria-hidden="true"/);
  assert.match(src, /role="status"/);
});
