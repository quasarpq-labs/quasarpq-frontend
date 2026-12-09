import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const src = fs.readFileSync(new URL("./BundleEmptyState.tsx", import.meta.url), "utf8");

test("BundleEmptyState includes accessible role=status and inline SVG illustration", () => {
  assert.match(src, /role="status"/);
  assert.match(src, /<svg/);
  assert.match(src, /aria-hidden="true"/);
});

test("BundleEmptyState supports optional onRunAudit CTA", () => {
  assert.match(src, /onRunAudit\?: \(\) => void/);
  assert.match(src, /Analyze Bundle/);
});
