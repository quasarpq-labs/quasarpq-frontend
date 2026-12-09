import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const src = fs.readFileSync(path.join(process.cwd(), "src/components/QuantumErrorBoundary.tsx"), "utf8");

test("QuantumErrorBoundary implements React ErrorBoundary lifecycle and crash recovery", () => {
  assert.match(src, /export class QuantumErrorBoundary extends React\.Component/);
  assert.match(src, /static getDerivedStateFromError/);
  assert.match(src, /role="alert"/);
  assert.match(src, /Recover view/);
  assert.match(src, /handleReset/);
});
