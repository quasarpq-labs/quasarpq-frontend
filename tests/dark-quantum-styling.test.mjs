import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const cssSource = fs.readFileSync(path.resolve("src/app/globals.css"), "utf8");
const themeSource = fs.readFileSync(path.resolve("src/styles/darkQuantumTheme.ts"), "utf8");

test("globals.css defines dark-quantum utility classes backed by root CSS variables", () => {
  for (const cls of [
    ".quantum-panel",
    ".quantum-panel-interactive",
    ".quantum-glow-cyan",
    ".quantum-glow-emerald",
  ]) {
    assert.ok(cssSource.includes(cls), `Missing CSS utility ${cls}`);
  }
  assert.ok(cssSource.includes("var(--bg-panel)"));
  assert.ok(cssSource.includes("var(--border-quantum)"));
});

test("darkQuantumTheme exports token map and Tailwind class helpers", () => {
  assert.match(themeSource, /export const DARK_QUANTUM_TOKENS/);
  assert.match(themeSource, /export function cn\(/);
  assert.match(themeSource, /export function getQuantumSurfaceClass\(/);
  assert.match(themeSource, /export function getQuantumBadgeClass\(/);
});

test("theme colors match globals.css custom properties", () => {
  for (const hex of ["#050814", "#0b1121", "#111931", "#38bdf8", "#34d399", "#fbbf24", "#fb7185"]) {
    assert.ok(cssSource.includes(hex), `globals.css missing ${hex}`);
    assert.ok(themeSource.includes(hex), `darkQuantumTheme.ts missing ${hex}`);
  }
});

test("interactive surface enforces visible keyboard focus outline", () => {
  assert.ok(themeSource.includes("focus-visible:outline-sky-400"));
});
