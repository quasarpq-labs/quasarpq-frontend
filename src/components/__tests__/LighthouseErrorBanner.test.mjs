import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../LighthouseErrorBanner.tsx', import.meta.url), 'utf8');
test('LighthouseErrorBanner exposes alert role and retry handler', () => {
  assert.match(src, /role="alert"/);
  assert.match(src, /onRetry/);
});
