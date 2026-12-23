import type { Job } from '../types';
import { computeSkillCompatibility } from '../utils/jobUtils';

export interface JobRecommendationItem {
  job: Job;
  matchedSkills: string[];
  missingSkills: string[];
  skillCoveragePercent: number;
  recommendationReason: string;
}

/**
 * Recommendation service adapter prepared for ASP.NET Core AI Recommendation API:
 * GET /api/recommendations?minMatch=75
 */
export const recommendationService = {
  getRecommendations(
    jobs: Job[],
    userSkills: string[],
    minMatchScore: number = 0
  ): JobRecommendationItem[] {
    return jobs
      .filter((job) => job.status === 'Active' && job.matchScore >= minMatchScore)
      .sort((a, b) => b.matchScore - a.matchScore)
      .map((job) => {
        const compat = computeSkillCompatibility(job.requiredSkills, userSkills);
        const topMatched = compat.matchedSkills.slice(0, 3).join(', ');
        const reason = topMatched
          ? `Recommended for overlap in ${topMatched} and strong ${job.workMode.toLowerCase()} alignment (${job.location}).`
          : `Included based on seniority range (${job.experienceDisplay}) and salary band (${job.salaryDisplay}).`;

        return {
          job,
          matchedSkills: compat.matchedSkills,
          missingSkills: compat.missingSkills,
          skillCoveragePercent: compat.skillCoveragePercent,
          recommendationReason: reason,
        };
      });
  },
};
