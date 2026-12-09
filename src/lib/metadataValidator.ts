import type { Metadata } from "next";

export interface MetadataAuditResult {
  valid: boolean;
  missing: string[];
  warnings: string[];
}

export function validateOpenGraphMetadata(meta: Metadata): MetadataAuditResult {
  const missing: string[] = [];
  const warnings: string[] = [];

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
