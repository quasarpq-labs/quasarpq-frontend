import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const src = fs.readFileSync(path.join(process.cwd(), "src/components/MetadataPreviewSkeleton.tsx"), "utf8");

test("MetadataPreviewSkeleton renders accessible loading skeleton state", () => {
  assert.match(src, /role="status"/);
  assert.match(src, /aria-busy="true"/);
  assert.match(src, /animate-pulse/);
  assert.match(src, /export function clampSkeletonRows/);
});
