export interface ChunkBudgetInput {
  name: string;
  gzipBytes: number;
  maxGzipBytes: number;
}

export interface ChunkBudgetResult {
  name: string;
  passed: boolean;
  utilizationPct: number;
  excessBytes: number;
}

export function evaluateChunkBudgets(chunks: ChunkBudgetInput[]): { allPassed: boolean; results: ChunkBudgetResult[] } {
  const results = chunks.map((chunk) => {
    const excessBytes = Math.max(0, chunk.gzipBytes - chunk.maxGzipBytes);
    const utilizationPct = chunk.maxGzipBytes > 0 ? Math.round((chunk.gzipBytes / chunk.maxGzipBytes) * 1000) / 10 : 100;
    return { name: chunk.name, passed: excessBytes === 0, utilizationPct, excessBytes };
  });
  return { allPassed: results.every((r) => r.passed), results };
}
