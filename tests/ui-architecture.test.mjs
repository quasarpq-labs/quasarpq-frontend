import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("UI architecture guide documents core components and commands", () => {
  const doc = fs.readFileSync("docs/ui-architecture.md", "utf8");
  assert.match(doc, /QuantumScanner/);
  assert.match(doc, /VaultStudio/);
  assert.match(doc, /npm run typecheck/);
  assert.match(doc, /npm run build/);
});

test("Storybook-style example exports stories and preview component", () => {
  const src = fs.readFileSync("src/components/examples/UiArchitectureExamples.tsx", "utf8");
  assert.match(src, /export const uiArchitectureStories/);
  assert.match(src, /export function UiArchitectureStoryPreview/);
  assert.match(src, /connectedAddress=\{null\}/);
  assert.match(src, /<VaultStudio \/>/);
});
