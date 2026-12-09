"use client";

import React from "react";

export interface OpenGraphMetadataConfig {
  title: string;
  description: string;
  url: string;
  imageUrl?: string;
  siteName?: string;
  twitterCard?: "summary" | "summary_large_image";
  robots?: string;
}

export interface MetadataPreviewCardProps {
  metadata: OpenGraphMetadataConfig;
  className?: string;
}

export function normalizeCanonicalUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return "";
    }
    return parsed.toString();
  } catch {
    return "";
  }
}

export function MetadataPreviewCard({
  metadata,
  className = "",
}: MetadataPreviewCardProps) {
  const safeUrl = normalizeCanonicalUrl(metadata.url);
  const safeImage = metadata.imageUrl ? normalizeCanonicalUrl(metadata.imageUrl) : "";
  const twitterCard = metadata.twitterCard ?? "summary_large_image";

  return (
    <article
      aria-label="OpenGraph metadata preview"
      className={`rounded-xl border border-slate-800 bg-slate-950/90 p-5 text-slate-100 shadow-lg ${className}`.trim()}
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-sky-400">
          {metadata.siteName ?? "QuasarPQ"} · {twitterCard}
        </span>
        {metadata.robots ? (
          <span className="rounded-full bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
            {metadata.robots}
          </span>
        ) : null}
      </div>
      {safeImage ? (
        <div className="mt-4 overflow-hidden rounded-lg border border-slate-800 bg-slate-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={safeImage}
            alt={`${metadata.title} OpenGraph preview`}
            className="h-44 w-full object-cover"
          />
        </div>
      ) : null}
      <h3 className="mt-4 text-base font-semibold text-slate-50">{metadata.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{metadata.description}</p>
      <dl className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-800 pt-3 font-mono text-xs text-slate-400">
        <div className="flex items-center justify-between gap-2">
          <dt className="text-slate-500">og:url</dt>
          <dd className="truncate text-sky-300">{safeUrl || "invalid-url"}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-slate-500">twitter:card</dt>
          <dd className="text-slate-200">{twitterCard}</dd>
        </div>
      </dl>
    </article>
  );
}
