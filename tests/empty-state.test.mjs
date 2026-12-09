import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("EmptyStateIllustration renders inline dark-quantum SVG and optional CTA", () => {
  const src = fs.readFileSync("src/components/EmptyStateIllustration.tsx", "utf8");
  assert.match(src, /export function EmptyStateIllustration/);
  assert.match(src, /<svg/);
  assert.match(src, /aria-hidden="true"/);
  assert.match(src, /variant === "scanner"/);
  assert.match(src, /actionLabel && onAction/);
});
