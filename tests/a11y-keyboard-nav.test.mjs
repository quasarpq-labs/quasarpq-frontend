import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("HomePage implements WAI-ARIA tablist and keyboard navigation", () => {
  const src = fs.readFileSync("src/app/page.tsx", "utf8");
  assert.match(src, /role="tablist"/);
  assert.match(src, /role="tab"/);
  assert.match(src, /role="tabpanel"/);
  assert.match(src, /aria-selected=/);
  assert.match(src, /aria-controls=/);
  assert.match(src, /ArrowRight/);
  assert.match(src, /ArrowLeft/);
  assert.match(src, /Home/);
  assert.match(src, /End/);
});

test("HomePage includes skip link, alert live region, and focus-visible rings", () => {
  const src = fs.readFileSync("src/app/page.tsx", "utf8");
  assert.match(src, /Skip to main content/);
  assert.match(src, /role="alert"/);
  assert.match(src, /aria-live="assertive"/);
  assert.match(src, /focus-visible:ring-2/);
});

test("Accessibility audit guide documents keyboard and ARIA standards", () => {
  const doc = fs.readFileSync("docs/accessibility-audit.md", "utf8");
  assert.match(doc, /WCAG 2\.1 AA/);
  assert.match(doc, /WAI-ARIA Tablist/);
});
