import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../PlaywrightErrorBanner.tsx', import.meta.url), 'utf8');
test('PlaywrightErrorBanner has alert role and retry button', () => {
  assert.match(src, /role="alert"/);
  assert.match(src, /onRetry/);
});
