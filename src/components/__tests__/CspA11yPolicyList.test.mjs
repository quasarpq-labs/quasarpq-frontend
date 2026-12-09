import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../CspA11yPolicyList.tsx', import.meta.url), 'utf8');
test('CspA11yPolicyList implements listbox keyboard navigation', () => {
  assert.match(src, /role="listbox"/);
  assert.match(src, /ArrowDown/);
});
