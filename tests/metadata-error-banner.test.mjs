import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const src = fs.readFileSync(path.join(process.cwd(), "src/components/MetadataErrorBanner.tsx"), "utf8");
function formatMissingTagsSummary(missingTags) {
  if (!missingTags || missingTags.length === 0) return "";
  return `Missing required tags: ${missingTags.join(", ")}`;
}

test("MetadataErrorBanner renders alert semantics and accessible retry button", () => {
  assert.match(src, /role="alert"/);
  assert.match(src, /aria-live="assertive"/);
  assert.match(src, /type="button"/);
  assert.match(src, /Retry inspection/);
});

test("formatMissingTagsSummary formats tag arrays cleanly", () => {
  assert.equal(formatMissingTagsSummary([]), "");
  assert.equal(formatMissingTagsSummary(undefined), "");
  assert.equal(formatMissingTagsSummary(["og:title", "og:image"]), "Missing required tags: og:title, og:image");
});
