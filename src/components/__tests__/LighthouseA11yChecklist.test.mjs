import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../LighthouseA11yChecklist.tsx', import.meta.url), 'utf8');
test('LighthouseA11yChecklist exposes aria-pressed toggle and section label', () => {
  assert.match(src, /aria-pressed=/);
  assert.match(src, /aria-label="Lighthouse accessibility audit checklist"/);
});
