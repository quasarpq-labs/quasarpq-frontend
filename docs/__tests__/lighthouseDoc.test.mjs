import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const md = fs.readFileSync(new URL('../LIGHTHOUSE_AUDIT_EXAMPLE.md', import.meta.url), 'utf8');
test('Lighthouse doc contains target thresholds and CLI command', () => {
  assert.match(md, /Performance/);
  assert.match(md, /Accessibility/);
  assert.match(md, /npx lighthouse/);
});
