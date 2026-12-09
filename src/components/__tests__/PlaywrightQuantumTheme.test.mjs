import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../PlaywrightQuantumTheme.tsx', import.meta.url), 'utf8');
test('PlaywrightQuantumTheme defines dark-quantum tokens and panel', () => {
  assert.match(src, /QUANTUM_CI_THEME/);
  assert.match(src, /bg-slate-950/);
  assert.match(src, /text-cyan-300/);
});
