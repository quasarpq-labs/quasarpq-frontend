import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const src = fs.readFileSync(path.join(process.cwd(), "src/components/MetadataEmptyState.tsx"), "utf8");

test("MetadataEmptyState renders decorative SVG illustration and accessible section", () => {
  assert.match(src, /export function MetadataEmptyState/);
  assert.match(src, /aria-label="Empty metadata state"/);
  assert.match(src, /aria-hidden="true"/);
  assert.match(src, /<svg/);
  assert.match(src, /No OpenGraph metadata configured/);
});
