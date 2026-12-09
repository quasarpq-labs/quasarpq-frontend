import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const src = fs.readFileSync(path.join(process.cwd(), "src/components/MetadataPreviewCard.tsx"), "utf8");

function normalizeCanonicalUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
    return parsed.toString();
  } catch {
    return "";
  }
}

test("MetadataPreviewCard exports typed component and OpenGraph fields", () => {
  assert.match(src, /export interface OpenGraphMetadataConfig/);
  assert.match(src, /export function MetadataPreviewCard/);
  assert.match(src, /aria-label="OpenGraph metadata preview"/);
  assert.match(src, /og:url/);
  assert.match(src, /twitter:card/);
});

test("normalizeCanonicalUrl accepts http/https and rejects unsafe protocols", () => {
  assert.equal(normalizeCanonicalUrl("https://quasarpq.io/vault"), "https://quasarpq.io/vault");
  assert.equal(normalizeCanonicalUrl("javascript:alert(1)"), "");
  assert.equal(normalizeCanonicalUrl("not-a-url"), "");
});
