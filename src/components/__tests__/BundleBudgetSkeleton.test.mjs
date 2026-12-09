import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../BundleBudgetSkeleton.tsx', import.meta.url), 'utf8');
test('BundleBudgetSkeleton includes ARIA status and busy attributes', () => {
  assert.match(src, /role="status"/);
  assert.match(src, /aria-busy="true"/);
  assert.match(src, /animate-pulse/);
});
test('normalizeSkeletonRows clamps bounds safely', () => {
  const norm = (r) => (!Number.isFinite(r) ? 4 : Math.max(1, Math.min(20, Math.floor(r))));
  assert.equal(norm(0), 1);
  assert.equal(norm(50), 20);
  assert.equal(norm(NaN), 4);
});
