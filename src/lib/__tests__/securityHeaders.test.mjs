import test from 'node:test';
import assert from 'node:assert/strict';
const REQUIRED = ['content-security-policy', 'x-frame-options', 'x-content-type-options', 'referrer-policy'];
function auditSecurityHeaders(headers) {
  const norm = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v]));
  const missing = REQUIRED.filter((h) => !norm[h]);
  return { passed: missing.length === 0, missing };
}
test('passes when all required security headers are present', () => {
  const r = auditSecurityHeaders({
    'Content-Security-Policy': "default-src 'self'",
    'X-Frame-Options': 'DENY',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });
  assert.equal(r.passed, true);
});
test('reports missing headers accurately', () => {
  const r = auditSecurityHeaders({ 'X-Frame-Options': 'DENY' });
  assert.equal(r.passed, false);
  assert.equal(r.missing.length, 3);
});
