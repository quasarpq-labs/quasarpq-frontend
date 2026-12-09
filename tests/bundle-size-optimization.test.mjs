import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const compSource = fs.readFileSync(path.resolve("src/components/BundleOptimizationExample.tsx"), "utf8");
const docSource = fs.readFileSync(path.resolve("docs/bundle-size-optimization.md"), "utf8");

test("BundleOptimizationExample exports component, strategy data, and savings helper", () => {
  assert.match(compSource, /^"use client";/);
  assert.match(compSource, /export const BUNDLE_STRATEGIES/);
  assert.match(compSource, /export function calculateBundleSavings\(/);
  assert.match(compSource, /export function BundleOptimizationExample\(/);
});

test("covers dynamic import, icon tree-shaking, and lazy Stellar SDK strategies", () => {
  assert.ok(compSource.includes("dynamic-import"));
  assert.ok(compSource.includes("icon-tree-shake"));
  assert.ok(compSource.includes("lazy-stellar-sdk"));
});

test("docs/bundle-size-optimization.md provides Storybook usage and verification command", () => {
  assert.ok(docSource.includes("BundleOptimizationExample"));
  assert.ok(docSource.includes("next/dynamic"));
  assert.ok(docSource.includes("npm run typecheck && npm run build"));
});

test("interactive controls include ARIA tablist and 44px touch target", () => {
  assert.ok(compSource.includes('role="tablist"'));
  assert.ok(compSource.includes("min-h-[44px]"));
});
