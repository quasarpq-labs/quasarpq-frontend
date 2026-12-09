import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../BundleErrorBanner.tsx', import.meta.url), 'utf8');
test('BundleErrorBanner uses alert role and assertive live region', () => {
  assert.match(src, /role="alert"/);
  assert.match(src, /aria-live="assertive"/);
  assert.match(src, /onRetry/);
});
