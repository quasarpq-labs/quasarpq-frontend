import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const src = fs.readFileSync(new URL("./BundleResponsiveGrid.tsx", import.meta.url), "utf8");

test("BundleResponsiveGrid renders stacked mobile cards under sm breakpoint", () => {
  assert.match(src, /grid-cols-1 gap-2\.5 sm:hidden/);
  assert.match(src, /min-h-\[44px\]/);
});

test("BundleResponsiveGrid renders responsive table at sm+ breakpoints", () => {
  assert.match(src, /hidden overflow-x-auto .* sm:block/);
});
