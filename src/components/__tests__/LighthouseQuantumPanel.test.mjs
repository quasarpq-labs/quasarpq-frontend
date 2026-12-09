import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../LighthouseQuantumPanel.tsx', import.meta.url), 'utf8');
test('LighthouseQuantumPanel exports dark-quantum styles', () => {
  assert.match(src, /LIGHTHOUSE_QUANTUM_STYLES/);
  assert.match(src, /border-cyan-500/);
});
