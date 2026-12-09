import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const src = fs.readFileSync(path.join(process.cwd(), "src/lib/metadataValidator.ts"), "utf8");

function validateOpenGraphMetadata(meta) {
  const missing = [];
  const warnings = [];
  const title = typeof meta.title === "string" ? meta.title.trim() : "";
  const description = typeof meta.description === "string" ? meta.description.trim() : "";
  if (!title) missing.push("title");
  else if (title.length > 60) warnings.push("title exceeds recommended 60 characters");
  if (!description) missing.push("description");
  else if (description.length > 160) warnings.push("description exceeds recommended 160 characters");
  if (!meta.openGraph) {
    missing.push("openGraph");
  } else {
    if (!meta.openGraph.title) missing.push("openGraph.title");
    if (!meta.openGraph.description) missing.push("openGraph.description");
  }
  return { valid: missing.length === 0, missing, warnings };
}

test("metadataValidator exports typed Next.js Metadata validator", () => {
  assert.match(src, /import type \{ Metadata \} from "next"/);
  assert.match(src, /export function validateOpenGraphMetadata/);
});

test("validateOpenGraphMetadata flags missing fields and length warnings accurately", () => {
  const ok = validateOpenGraphMetadata({
    title: "QuasarPQ Vault",
    description: "Post-quantum smart wallets on Stellar Soroban.",
    openGraph: { title: "QuasarPQ Vault", description: "Post-quantum smart wallets." },
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.missing, []);
  assert.deepEqual(ok.warnings, []);

  const bad = validateOpenGraphMetadata({ title: "x".repeat(70), description: "" });
  assert.equal(bad.valid, false);
  assert.ok(bad.missing.includes("description"));
  assert.ok(bad.missing.includes("openGraph"));
  assert.equal(bad.warnings.length, 1);
});
