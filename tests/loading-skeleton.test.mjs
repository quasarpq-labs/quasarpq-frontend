import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("LoadingSkeleton exports SkeletonBlock and accessible LoadingSkeleton variants", () => {
  const src = fs.readFileSync("src/components/LoadingSkeleton.tsx", "utf8");
  assert.match(src, /export function SkeletonBlock/);
  assert.match(src, /export function LoadingSkeleton/);
  assert.match(src, /role="status"/);
  assert.match(src, /aria-busy="true"/);
  assert.match(src, /animate-pulse/);
  assert.match(src, /variant === "scanner"/);
});
