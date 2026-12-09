export interface LighthouseScores {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
}

export interface LighthouseAuditResult {
  passed: boolean;
  failures: string[];
}

export function checkLighthouseThresholds(
  scores: LighthouseScores,
  minScores: LighthouseScores = { performance: 90, accessibility: 95, bestPractices: 95, seo: 90 }
): LighthouseAuditResult {
  const failures: string[] = [];
  (Object.keys(minScores) as Array<keyof LighthouseScores>).forEach((k) => {
    if (scores[k] < minScores[k]) {
      failures.push(`${k}: ${scores[k]} < ${minScores[k]}`);
    }
  });
  return { passed: failures.length === 0, failures };
}
