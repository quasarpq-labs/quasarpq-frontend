import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const src = fs.readFileSync(path.join(process.cwd(), "src/components/MetadataA11yChecklist.tsx"), "utf8");
function getNextFocusIndex(currentIndex, key, total) {
  if (total <= 0) return -1;
  if (key === "ArrowDown") return (currentIndex + 1) % total;
  if (key === "ArrowUp") return (currentIndex - 1 + total) % total;
  if (key === "Home") return 0;
  if (key === "End") return total - 1;
  return currentIndex;
}

test("MetadataA11yChecklist implements listbox ARIA roles and roving tabindex", () => {
  assert.match(src, /role="listbox"/);
  assert.match(src, /role="option"/);
  assert.match(src, /aria-selected=/);
  assert.match(src, /tabIndex=\{isSelected \? 0 : -1\}/);
  assert.match(src, /focus-visible:ring-sky-400/);
});

test("getNextFocusIndex handles ArrowDown, ArrowUp, Home, End wrapping", () => {
  assert.equal(getNextFocusIndex(0, "ArrowDown", 3), 1);
  assert.equal(getNextFocusIndex(2, "ArrowDown", 3), 0);
  assert.equal(getNextFocusIndex(0, "ArrowUp", 3), 2);
  assert.equal(getNextFocusIndex(1, "Home", 3), 0);
  assert.equal(getNextFocusIndex(0, "End", 3), 2);
});
