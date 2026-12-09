import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../CspQuantumTheme.tsx', import.meta.url), 'utf8');
test('CspQuantumTheme exports dark-quantum tokens', () => {
  assert.match(src, /CSP_QUANTUM_TOKENS/);
  assert.match(src, /bg-slate-950/);
});
