import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("App layout configures Inter, JetBrains Mono, and dark mode shell", () => {
  const layout = fs.readFileSync("src/app/layout.tsx", "utf8");
  assert.match(layout, /Inter/);
  assert.match(layout, /JetBrains_Mono/);
  assert.match(layout, /className=\{`\$\{inter\.variable\} \$\{mono\.variable\} dark`\}/);
});

test("HomePage wires QuantumScanner and VaultStudio workspace tabs", () => {
  const page = fs.readFileSync("src/app/page.tsx", "utf8");
  assert.match(page, /QuantumScanner/);
  assert.match(page, /VaultStudio/);
  assert.match(page, /connectStellarWallet/);
  assert.match(page, /useState<"scanner" \| "vault">\("scanner"\)/);
});

test("WOTS+ library exports canonical post-quantum parameter constants", () => {
  const wots = fs.readFileSync("src/lib/wots.ts", "utf8");
  assert.match(wots, /export const WOTS_W = 16/);
  assert.match(wots, /export const WOTS_N = 32/);
  assert.match(wots, /export const WOTS_LEN1 = 64/);
  assert.match(wots, /export const WOTS_LEN2 = 3/);
  assert.match(wots, /export const WOTS_SIG_BYTES = WOTS_LEN \* WOTS_N/);
});

test("Core UI components declare client boundaries and typed exports", () => {
  const scanner = fs.readFileSync("src/components/QuantumScanner.tsx", "utf8");
  const studio = fs.readFileSync("src/components/VaultStudio.tsx", "utf8");
  assert.match(scanner, /^"use client";/);
  assert.match(scanner, /export function QuantumScanner/);
  assert.match(studio, /^"use client";/);
  assert.match(studio, /export function VaultStudio/);
});
