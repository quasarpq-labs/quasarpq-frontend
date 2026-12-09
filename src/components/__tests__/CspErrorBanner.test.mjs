import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../CspErrorBanner.tsx', import.meta.url), 'utf8');
test('CspErrorBanner exposes alert role and retry button', () => {
  assert.match(src, /role="alert"/);
  assert.match(src, /onRetry/);
});
