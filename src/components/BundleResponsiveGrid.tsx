"use client";

export interface BundleChunkRow {
  chunkName: string;
  rawKb: number;
  gzipKb: number;
}

export interface BundleResponsiveGridProps {
  chunks: BundleChunkRow[];
}

export function BundleResponsiveGrid({ chunks }: BundleResponsiveGridProps) {
  return (
    <div className="w-full space-y-3">
      {/* Mobile-first stacked cards (< 640px) with 44px minimum touch targets */}
      <div className="grid grid-cols-1 gap-2.5 sm:hidden">
        {chunks.map((c) => (
          <div
            key={c.chunkName}
            className="min-h-[44px] rounded-xl border border-sky-400/15 bg-[#0b1121] p-3"
          >
            <div className="truncate font-mono text-xs text-slate-100">{c.chunkName}</div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-400">
              <span>Raw: {c.rawKb.toFixed(1)} kB</span>
              <span className="font-mono text-sky-300">Gzip: {c.gzipKb.toFixed(1)} kB</span>
            </div>
          </div>
        ))}
      </div>

      {/* Tablet / Desktop table (>= 640px) */}
      <div className="hidden overflow-x-auto rounded-xl border border-sky-400/15 bg-[#0b1121] sm:block">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-sky-400/15 text-slate-400">
            <tr>
              <th className="px-4 py-2.5 font-medium">Chunk</th>
              <th className="px-4 py-2.5 font-medium text-right">Raw (kB)</th>
              <th className="px-4 py-2.5 font-medium text-right">Gzip (kB)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sky-400/10">
            {chunks.map((c) => (
              <tr key={c.chunkName} className="hover:bg-sky-500/5">
                <td className="px-4 py-2.5 font-mono text-slate-200">{c.chunkName}</td>
                <td className="px-4 py-2.5 text-right text-slate-400">{c.rawKb.toFixed(1)}</td>
                <td className="px-4 py-2.5 text-right font-mono text-sky-300">{c.gzipKb.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
