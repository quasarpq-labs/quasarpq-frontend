import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../LighthouseSkeleton.tsx', import.meta.url), 'utf8');
test('LighthouseSkeleton includes ARIA status and busy state', () => {
  assert.match(src, /role="status"/);
  assert.match(src, /aria-busy="true"/);
});
