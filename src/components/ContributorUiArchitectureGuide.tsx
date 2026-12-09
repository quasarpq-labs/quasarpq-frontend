"use client";

import React, { useState } from "react";
import { Layers, Shield, Cpu, FolderTree, CheckCircle2 } from "lucide-react";

export interface ArchitectureLayer {
  id: "app-router" | "components" | "crypto-lib" | "styling";
  name: string;
  path: string;
  responsibility: string;
  keyFiles: string[];
  conventions: string[];
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: "app-router",
    name: "Next.js App Router Shell",
    path: "src/app/",
    responsibility:
      "Owns root HTML metadata, global dark-quantum CSS variables, and top-level route composition.",
    keyFiles: ["src/app/layout.tsx", "src/app/page.tsx", "src/app/globals.css"],
    conventions: [
      "Keep layout.tsx as a Server Component whenever possible.",
      "Delegate interactive wallet and scanner flows to client components under src/components/.",
    ],
  },
  {
    id: "components",
    name: "Interactive Feature Components",
    path: "src/components/",
    responsibility:
      "Encapsulates post-quantum vault management, wallet scanning, and contributor UI views.",
    keyFiles: [
      "src/components/QuantumScanner.tsx",
      "src/components/VaultStudio.tsx",
      "src/components/ContributorUiArchitectureGuide.tsx",
    ],
    conventions: [
      "Mark interactive modules with 'use client' at line 1.",
      "Export explicit TypeScript interfaces for props and domain data.",
    ],
  },
  {
    id: "crypto-lib",
    name: "Stellar & WOTS+ Client Library",
    path: "src/lib/",
    responsibility:
      "Isolates Stellar SDK calls, wallet-kit adapters, WOTS+ hashing, and backend API clients from UI rendering.",
    keyFiles: ["src/lib/api.ts", "src/lib/wallet.ts", "src/lib/wots.ts"],
    conventions: [
      "Keep pure cryptographic helpers side-effect free and unit-testable.",
      "Never import React inside src/lib/ modules.",
    ],
  },
  {
    id: "styling",
    name: "Dark-Quantum Tailwind v4 Layer",
    path: "src/app/globals.css",
    responsibility:
      "Provides CSS custom properties for deep-space surfaces, cyan/emerald quantum accents, and accessible contrast.",
    keyFiles: ["src/app/globals.css", "postcss.config.mjs"],
    conventions: [
      "Use semantic CSS variables (--bg-space, --bg-panel, --border-quantum) for consistent theming.",
      "Ensure interactive controls meet 44px touch-target and keyboard focus visibility guidelines.",
    ],
  },
];

export interface ContributorUiArchitectureGuideProps {
  initialLayerId?: ArchitectureLayer["id"];
  title?: string;
}

const LAYER_ICONS: Record<ArchitectureLayer["id"], React.ReactNode> = {
  "app-router": <FolderTree className="h-4 w-4 text-sky-400" aria-hidden="true" />,
  components: <Layers className="h-4 w-4 text-emerald-400" aria-hidden="true" />,
  "crypto-lib": <Cpu className="h-4 w-4 text-amber-400" aria-hidden="true" />,
  styling: <Shield className="h-4 w-4 text-rose-400" aria-hidden="true" />,
};

export function ContributorUiArchitectureGuide({
  initialLayerId = "app-router",
  title = "Contributor UI Architecture Guide",
}: ContributorUiArchitectureGuideProps) {
  const [selectedId, setSelectedId] = useState<ArchitectureLayer["id"]>(initialLayerId);
  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedId) ?? ARCHITECTURE_LAYERS[0];

  return (
    <section
      aria-labelledby="contributor-ui-arch-heading"
      className="rounded-2xl border border-sky-400/20 bg-[#0b1121] p-6 text-slate-100 shadow-lg"
    >
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
            Frontend DX
          </p>
          <h2 id="contributor-ui-arch-heading" className="text-xl font-semibold text-white">
            {title}
          </h2>
        </div>
        <span className="inline-flex w-fit items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
          Next.js 15 App Router · React 19
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Frontend architecture layers"
        className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {ARCHITECTURE_LAYERS.map((layer) => {
          const isSelected = layer.id === activeLayer.id;
          return (
            <button
              key={layer.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${layer.id}`}
              id={`tab-${layer.id}`}
              onClick={() => setSelectedId(layer.id)}
              className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                isSelected
                  ? "border-sky-400/60 bg-sky-400/10 text-white"
                  : "border-slate-800 bg-[#050814]/70 text-slate-300 hover:border-sky-400/30 hover:bg-[#111931]"
              }`}
            >
              {LAYER_ICONS[layer.id]}
              <span className="truncate">{layer.name}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${activeLayer.id}`}
        aria-labelledby={`tab-${activeLayer.id}`}
        className="rounded-xl border border-slate-800/80 bg-[#050814]/80 p-5"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-white">{activeLayer.name}</h3>
          <code className="rounded-md border border-sky-400/20 bg-sky-950/50 px-2.5 py-0.5 text-xs text-sky-300">
            {activeLayer.path}
          </code>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-slate-300">
          {activeLayer.responsibility}
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Key Files
            </h4>
            <ul className="space-y-1.5">
              {activeLayer.keyFiles.map((file) => (
                <li
                  key={file}
                  className="rounded-lg border border-slate-800 bg-[#0b1121] px-3 py-1.5 font-mono text-xs text-sky-200"
                >
                  {file}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Contributor Conventions
            </h4>
            <ul className="space-y-2">
              {activeLayer.conventions.map((rule) => (
                <li key={rule} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContributorUiArchitectureGuide;
