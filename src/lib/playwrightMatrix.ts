export interface PlaywrightMatrixJob {
  browser: 'chromium' | 'firefox' | 'webkit';
  passed: number;
  failed: number;
}

export function evaluatePlaywrightMatrix(jobs: PlaywrightMatrixJob[]) {
  const totalPassed = jobs.reduce((s, j) => s + j.passed, 0);
  const totalFailed = jobs.reduce((s, j) => s + j.failed, 0);
  return {
    allPassed: jobs.length > 0 && totalFailed === 0,
    totalPassed,
    totalFailed,
    browsers: jobs.map((j) => j.browser),
  };
}
