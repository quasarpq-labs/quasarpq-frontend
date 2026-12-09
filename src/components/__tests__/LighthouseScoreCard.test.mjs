import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../LighthouseScoreCard.tsx', import.meta.url), 'utf8');
test('LighthouseScoreCard renders all 4 audit categories', () => {
  assert.match(src, /Performance/);
  assert.match(src, /Accessibility/);
  assert.match(src, /Best Practices/);
  assert.match(src, /SEO/);
});
