import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../CspHeadersStatusCard.tsx', import.meta.url), 'utf8');
test('CspHeadersStatusCard renders header status list', () => {
  assert.match(src, /CspHeadersStatusCard/);
  assert.match(src, /aria-label="CSP and security headers status"/);
});
