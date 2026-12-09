import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const doc = fs.readFileSync(new URL('../ERROR_BOUNDARY_GUIDE.md', import.meta.url), 'utf8');
test('ErrorBoundary guide documents reset recovery handler', () => {
  assert.match(doc, /role="alert"/);
  assert.match(doc, /reset/);
});
