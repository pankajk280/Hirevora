import { COMPANIES, INITIAL_JOBS } from '../data/mockData';
import type { Company, Job, JobFilterCriteria } from '../types';
import { filterAndSortJobs } from '../utils/jobUtils';

/**
 * Job discovery service adapter prepared for ASP.NET Core Web API:
 * GET /api/jobs?query=&location=&workMode=...
 * GET /api/jobs/{id}
 * GET /api/companies
 */
export const jobService = {
  getAllJobs(): Job[] {
    return INITIAL_JOBS;
  },

  searchJobs(jobs: Job[], filters: JobFilterCriteria): Job[] {
    return filterAndSortJobs(jobs, filters);
  },

  getJobById(jobs: Job[], id: string): Job | undefined {
    return jobs.find((job) => job.id === id);
  },

  getCompanyById(companyId: string): Company | undefined {
    return COMPANIES.find((c) => c.id === companyId);
  },

  getAllCompanies(): Company[] {
    return COMPANIES;
  },

  getAllUniqueSkills(jobs: Job[]): string[] {
    const set = new Set<string>();
    for (const job of jobs) {
      job.requiredSkills.forEach((s) => set.add(s));
      job.preferredSkills.forEach((s) => set.add(s));
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  },
};
