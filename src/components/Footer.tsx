import React from "react";

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export const DRIPS_WAVE_ATTRIBUTION = {
  program: "Drips Wave",
  ecosystem: "Stellar Soroban",
  href: "https://www.drips.network/wave",
  badgeText: "Built with Stellar & Drips Wave",
} as const;

export const FOOTER_LINKS: readonly FooterLink[] = [
  {
    label: "Drips Wave",
    href: DRIPS_WAVE_ATTRIBUTION.href,
    external: true,
  },
  {
    label: "Stellar Soroban",
    href: "https://stellar.org/soroban",
    external: true,
  },
  {
    label: "QuasarPQ GitHub",
    href: "https://github.com/quasarpq-labs",
    external: true,
  },
];

export interface FooterProps {
  year?: number;
  links?: readonly FooterLink[];
}

export function Footer({
  year = 2026,
  links = FOOTER_LINKS,
}: FooterProps) {
  return (
    <footer
      aria-label="Site footer and Drips Wave attribution"
      className="mt-12 border-t border-slate-800/80 pt-6 pb-8 text-xs text-slate-400"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-medium text-slate-200">
            QuasarPQ &copy; {year} · Post-Quantum Smart Vaults on{" "}
            {DRIPS_WAVE_ATTRIBUTION.ecosystem}
          </p>
          <p className="text-slate-400">
            <span data-testid="drips-wave-attribution">
              {DRIPS_WAVE_ATTRIBUTION.badgeText}
            </span>{" "}
            — open-source contributor rewards powered by{" "}
            <a
              href={DRIPS_WAVE_ATTRIBUTION.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-300 underline decoration-sky-500/40 underline-offset-2 transition hover:text-sky-200"
            >
              {DRIPS_WAVE_ATTRIBUTION.program}
            </a>
            .
          </p>
        </div>

        <nav
          aria-label="Footer attribution links"
          className="flex flex-wrap items-center gap-4"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="text-slate-300 transition hover:text-sky-200"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
