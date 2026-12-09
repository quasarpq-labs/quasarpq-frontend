import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const doc = fs.readFileSync(new URL('../CSP_SECURITY_HEADERS.md', import.meta.url), 'utf8');
test('CSP doc covers required security headers', () => {
  assert.match(doc, /Content-Security-Policy/);
  assert.match(doc, /X-Frame-Options/);
  assert.match(doc, /X-Content-Type-Options/);
  assert.match(doc, /Referrer-Policy/);
});
