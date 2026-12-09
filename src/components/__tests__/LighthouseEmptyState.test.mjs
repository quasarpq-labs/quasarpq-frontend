import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../LighthouseEmptyState.tsx', import.meta.url), 'utf8');
test('LighthouseEmptyState renders accessible chart icon and status', () => {
  assert.match(src, /aria-hidden="true"/);
  assert.match(src, /role="status"/);
});
