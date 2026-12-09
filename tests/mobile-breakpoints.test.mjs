import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("HomePage enforces zero horizontal overflow and responsive mobile breakpoints", () => {
  const src = fs.readFileSync("src/app/page.tsx", "utf8");
  assert.match(src, /overflow-x-hidden/);
  assert.match(src, /flex-col.*sm:flex-row/);
  assert.match(src, /grid grid-cols-2 gap-2 sm:flex/);
});

test("Interactive header and tab buttons enforce >=44px mobile touch targets", () => {
  const src = fs.readFileSync("src/app/page.tsx", "utf8");
  const matches = src.match(/min-h-\[44px\]/g) || [];
  assert.ok(matches.length >= 3, `Expected >=3 44px touch targets, got ${matches.length}`);
});
