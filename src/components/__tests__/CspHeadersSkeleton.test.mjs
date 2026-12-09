import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../CspHeadersSkeleton.tsx', import.meta.url), 'utf8');
test('CspHeadersSkeleton uses status role and aria-busy', () => {
  assert.match(src, /role="status"/);
  assert.match(src, /aria-busy="true"/);
});
