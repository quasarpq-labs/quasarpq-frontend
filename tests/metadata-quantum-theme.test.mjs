import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const src = fs.readFileSync(path.join(process.cwd(), "src/components/MetadataQuantumTheme.ts"), "utf8");

test("DARK_QUANTUM_METADATA_THEME defines dark-quantum Tailwind tokens", () => {
  assert.match(src, /bg-slate-950\/95/);
  assert.match(src, /border-cyan-500\/30/);
  assert.match(src, /text-indigo-200/);
  assert.match(src, /export function composeQuantumCardClasses/);
});
