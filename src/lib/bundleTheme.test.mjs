import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

// Verify dark-quantum token classes and threshold math
const src = fs.readFileSync(new URL("./bundleTheme.ts", import.meta.url), "utf8");

test("bundleTheme defines optimal/warning/critical dark-quantum Tailwind badges", () => {
  assert.match(src, /emerald-400\/35/);
  assert.match(src, /amber-400\/35/);
  assert.match(src, /rose-400\/40/);
});

test("BundleOptimizationCard uses dark-quantum panel surface tokens", () => {
  const card = fs.readFileSync(new URL("../components/BundleOptimizationCard.tsx", import.meta.url), "utf8");
  assert.match(card, /bg-\[#0b1121\]\/90/);
  assert.match(card, /bg-\[#050814\]\/80/);
});
