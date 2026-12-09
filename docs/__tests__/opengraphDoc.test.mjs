import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const doc = fs.readFileSync(new URL('../OPENGRAPH_METADATA_GUIDE.md', import.meta.url), 'utf8');
test('OpenGraph guide documents metadata and twitter card', () => {
  assert.match(doc, /openGraph/);
  assert.match(doc, /summary_large_image/);
});
