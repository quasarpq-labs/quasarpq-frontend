import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const doc = fs.readFileSync(new URL('../PLAYWRIGHT_CI_WORKFLOW.md', import.meta.url), 'utf8');
test('Playwright workflow doc includes install and test commands', () => {
  assert.match(doc, /npx playwright install/);
  assert.match(doc, /npx playwright test/);
});
