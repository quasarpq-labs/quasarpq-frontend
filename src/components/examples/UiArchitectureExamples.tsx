"use client";

import React from "react";
import { QuantumScanner } from "@/components/QuantumScanner";
import { VaultStudio } from "@/components/VaultStudio";

export interface ComponentStoryMeta {
  id: string;
  title: string;
  description: string;
  render: () => React.ReactElement;
}

const SAMPLE_TESTNET_ADDRESS =
  "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF";

export const uiArchitectureStories: readonly ComponentStoryMeta[] = [
  {
    id: "quantum-scanner-disconnected",
    title: "QuantumScanner / Disconnected Default",
    description:
      "Initial scanner state when no Stellar wallet is connected yet.",
    render: () => <QuantumScanner connectedAddress={null} />,
  },
  {
    id: "quantum-scanner-connected",
    title: "QuantumScanner / Connected Testnet Wallet",
    description:
      "Scanner pre-populated with a connected Stellar Testnet public key.",
    render: () => <QuantumScanner connectedAddress={SAMPLE_TESTNET_ADDRESS} />,
  },
  {
    id: "vault-studio-default",
    title: "VaultStudio / Default Flow",
    description:
      "Post-quantum Merkle WOTS+ vault studio in its default state.",
    render: () => <VaultStudio />,
  },
] as const;

export function UiArchitectureStoryPreview({
  storyId = "quantum-scanner-disconnected",
}: {
  storyId?: string;
}) {
  const activeStory =
    uiArchitectureStories.find((story) => story.id === storyId) ??
    uiArchitectureStories[0];

  return (
    <section
      aria-label={`Story preview: ${activeStory.title}`}
      className="rounded-2xl border border-sky-400/20 bg-slate-950/60 p-6"
    >
      <header className="mb-4 border-b border-sky-400/15 pb-3">
        <h2 className="text-sm font-semibold text-sky-200">
          {activeStory.title}
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          {activeStory.description}
        </p>
      </header>
      {activeStory.render()}
    </section>
  );
}
