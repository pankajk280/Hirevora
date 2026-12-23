import type { AutoApplyLogEntry, AutoApplyRules, AutoApplyStats, Job } from '../types';

/**
 * Auto Apply simulation service adapter prepared for future ASP.NET Core background workers:
 * GET /api/auto-apply/rules
 * PUT /api/auto-apply/rules
 * POST /api/auto-apply/simulate-scan
 */
export const autoApplyService = {
  evaluateSimulationScan(
    jobs: Job[],
    rules: AutoApplyRules,
    appliedJobIds: Set<string>,
    currentStats: AutoApplyStats
  ): { nextStats: AutoApplyStats; newLogs: AutoApplyLogEntry[] } {
    const activeJobs = jobs.filter((j) => j.status === 'Active');
    const newLogs: AutoApplyLogEntry[] = [];
    let matched = 0;
    let attempted = 0;
    let completed = 0;
    let reviewCount = 0;

    const nowStamp = `${new Date().toISOString().slice(0, 10)} · ${new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })}`;

    for (const job of activeJobs) {
      if (attempted >= rules.dailyLimit) break;

      const isExcludedCompany = rules.excludedCompanies.some(
        (c) => c.trim() && job.companyName.toLowerCase().includes(c.trim().toLowerCase())
      );
      const hasExcludedKeyword = rules.excludedKeywords.some(
        (kw) => kw.trim() && `${job.title} ${job.description}`.toLowerCase().includes(kw.trim().toLowerCase())
      );

      if (isExcludedCompany || hasExcludedKeyword) {
        newLogs.push({
          id: `aa-${Date.now()}-${job.id}`,
          jobTitle: job.title,
          companyName: job.companyName,
          matchScore: job.matchScore,
          outcome: 'Skipped (Excluded)',
          reason: isExcludedCompany ? 'Excluded company rule matched.' : 'Excluded keyword rule matched.',
          timestamp: nowStamp,
        });
        continue;
      }

      if (rules.avoidDuplicates && appliedJobIds.has(job.id)) {
        continue;
      }

      if (rules.onlyAboveMatchScore && job.matchScore < rules.minMatchPercentage) {
        continue;
      }

      matched += 1;
      attempted += 1;

      if (rules.requireUserApproval) {
        reviewCount += 1;
        newLogs.push({
          id: `aa-${Date.now()}-${job.id}`,
          jobTitle: job.title,
          companyName: job.companyName,
          matchScore: job.matchScore,
          outcome: 'Needs Review',
          reason: 'Demo simulation paused — user approval required before submitting.',
          timestamp: nowStamp,
        });
      } else {
        completed += 1;
        newLogs.push({
          id: `aa-${Date.now()}-${job.id}`,
          jobTitle: job.title,
          companyName: job.companyName,
          matchScore: job.matchScore,
          outcome: 'Simulated Submission',
          reason: `Matched >= ${rules.minMatchPercentage}% demo threshold (no real external submission).`,
          timestamp: nowStamp,
        });
      }
    }

    return {
      nextStats: {
        jobsScanned: currentStats.jobsScanned + activeJobs.length,
        jobsMatched: currentStats.jobsMatched + matched,
        applicationsAttempted: currentStats.applicationsAttempted + attempted,
        applicationsCompleted: currentStats.applicationsCompleted + completed,
        applicationsRequiringReview: currentStats.applicationsRequiringReview + reviewCount,
      },
      newLogs,
    };
  },
};
