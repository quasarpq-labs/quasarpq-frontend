import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const componentPath = path.resolve("src/components/ContributorUiArchitectureGuide.tsx");
const source = fs.readFileSync(componentPath, "utf8");

test("ContributorUiArchitectureGuide is a Next.js client component with named and default exports", () => {
  assert.match(source, /^"use client";/);
  assert.match(source, /export function ContributorUiArchitectureGuide\(/);
  assert.match(source, /export default ContributorUiArchitectureGuide;/);
});

test("ARCHITECTURE_LAYERS covers all four core frontend layers", () => {
  for (const layerId of ["app-router", "components", "crypto-lib", "styling"]) {
    assert.ok(source.includes(`id: "${layerId}"`), `Missing layer ${layerId}`);
  }
  assert.ok(source.includes("src/app/layout.tsx"));
  assert.ok(source.includes("src/components/QuantumScanner.tsx"));
  assert.ok(source.includes("src/lib/wots.ts"));
});

test("implements accessible tablist and tabpanel ARIA semantics", () => {
  assert.ok(source.includes('role="tablist"'));
  assert.ok(source.includes('role="tab"'));
  assert.ok(source.includes('role="tabpanel"'));
  assert.ok(source.includes("aria-selected={isSelected}"));
});

test("uses dark-quantum surface palette and 44px touch targets", () => {
  assert.ok(source.includes("bg-[#0b1121]"));
  assert.ok(source.includes("min-h-[44px]"));
});
