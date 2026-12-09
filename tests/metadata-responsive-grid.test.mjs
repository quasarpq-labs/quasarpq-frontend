import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const src = fs.readFileSync(path.join(process.cwd(), "src/components/MetadataResponsiveGrid.tsx"), "utf8");

test("MetadataResponsiveGrid implements mobile-first Tailwind breakpoints and overflow protection", () => {
  assert.match(src, /grid-cols-1/);
  assert.match(src, /sm:grid-cols-2/);
  assert.match(src, /lg:grid-cols-3/);
  assert.match(src, /min-w-0/);
  assert.match(src, /break-words/);
});
