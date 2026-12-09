import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const src = fs.readFileSync(new URL("./LighthouseMobileSummary.tsx", import.meta.url), "utf8");

test("LighthouseMobileSummary uses 2-col mobile grid and 4-col sm+ grid", () => {
  assert.match(src, /grid-cols-2 gap-2\.5 sm:grid-cols-4/);
  assert.match(src, /min-h-\[76px\]/);
});

test("LighthouseMobileSummary classifies >=90, >=50, and <50 Lighthouse thresholds", () => {
  assert.match(src, /score >= 90/);
  assert.match(src, /score >= 50/);
});
