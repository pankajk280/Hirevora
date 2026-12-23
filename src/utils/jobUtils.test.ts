import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateProfileCompletion,
  computeSkillCompatibility,
  filterAndSortJobs,
  getApplicationStatusSummary,
  isValidResumeFile,
  paginateItems,
  sanitizeExternalUrl,
} from './jobUtils';
import type { Application, Job, JobFilterCriteria, User } from '../types';

const sampleJobs: Job[] = [
  {
    id: 'j1',
    title: 'Senior .NET Developer',
    companyId: 'c1',
    companyName: 'TechNova',
    location: 'Pune, India',
    country: 'India',
    workMode: 'Hybrid',
    salaryDisplay: '₹8–12 LPA',
    salaryMinLpa: 8,
    salaryMaxLpa: 12,
    currency: 'INR',
    experienceDisplay: '3–5 years',
    experienceLevel: 'Mid (2–4 yrs)',
    employmentType: 'Full-time',
    postedDate: '2026-12-21T00:00:00.000Z',
    postedLabel: '2 days ago',
    matchScore: 94,
    requiredSkills: ['C#', 'ASP.NET Core', 'SQL Server', 'React'],
    preferredSkills: ['Azure', 'Docker'],
    description: 'Build distributed APIs.',
    responsibilities: [],
    requirements: [],
    benefits: [],
    source: 'Direct',
    applyUrl: 'https://example.com/jobs/1',
    status: 'Active',
    aiSummaryDemo: 'Strong match',
    suggestedSkillsToLearn: ['Azure'],
    experienceCompatibility: 95,
    locationCompatibility: 90,
    salaryCompatibility: 92,
  },
  {
    id: 'j2',
    title: 'Cloud Backend Engineer',
    companyId: 'c2',
    companyName: 'NordicStack',
    location: 'Berlin, Germany (Remote)',
    country: 'Germany',
    workMode: 'Remote',
    salaryDisplay: '€65k–€82k',
    salaryMinLpa: 58,
    salaryMaxLpa: 74,
    currency: 'EUR',
    experienceDisplay: '4–7 years',
    experienceLevel: 'Senior (4–7 yrs)',
    employmentType: 'Full-time',
    postedDate: '2026-12-22T00:00:00.000Z',
    postedLabel: '1 day ago',
    matchScore: 86,
    requiredSkills: ['C#', 'Docker', 'PostgreSQL'],
    preferredSkills: ['Kubernetes'],
    description: 'Remote cloud microservices.',
    responsibilities: [],
    requirements: [],
    benefits: [],
    source: 'Direct',
    applyUrl: 'https://example.com/jobs/2',
    status: 'Active',
    aiSummaryDemo: 'Good remote fit',
    suggestedSkillsToLearn: ['Kubernetes'],
    experienceCompatibility: 85,
    locationCompatibility: 100,
    salaryCompatibility: 90,
  },
];

const defaultFilters: JobFilterCriteria = {
  query: '',
  location: 'all',
  workMode: 'all',
  experienceLevel: 'all',
  minSalaryLpa: 0,
  employmentType: 'all',
  skill: 'all',
  datePosted: 'all',
  company: 'all',
  sortBy: 'match',
};

test('filterAndSortJobs filters by query and work mode accurately', () => {
  const remoteOnly = filterAndSortJobs(sampleJobs, { ...defaultFilters, workMode: 'Remote' });
  assert.equal(remoteOnly.length, 1);
  assert.equal(remoteOnly[0].id, 'j2');

  const dotnetSearch = filterAndSortJobs(sampleJobs, { ...defaultFilters, query: '.net' });
  assert.equal(dotnetSearch.length, 1);
  assert.equal(dotnetSearch[0].id, 'j1');
});

test('filterAndSortJobs sorts by newest and salary', () => {
  const newest = filterAndSortJobs(sampleJobs, { ...defaultFilters, sortBy: 'newest' });
  assert.equal(newest[0].id, 'j2');

  const highestSalary = filterAndSortJobs(sampleJobs, { ...defaultFilters, sortBy: 'salary' });
  assert.equal(highestSalary[0].id, 'j2');
});

test('paginateItems bounds pages cleanly', () => {
  const page = paginateItems([1, 2, 3, 4, 5], 2, 2);
  assert.deepEqual(page.items, [3, 4]);
  assert.equal(page.totalPages, 3);
  const clamped = paginateItems([1, 2], 99, 2);
  assert.equal(clamped.page, 1);
});

test('computeSkillCompatibility partitions matched and missing skills case-insensitively', () => {
  const result = computeSkillCompatibility(
    ['C#', 'ASP.NET Core', 'Azure', 'Docker'],
    ['c#', 'asp.net core', 'React']
  );
  assert.deepEqual(result.matchedSkills, ['C#', 'ASP.NET Core']);
  assert.deepEqual(result.missingSkills, ['Azure', 'Docker']);
  assert.equal(result.skillCoveragePercent, 50);
});

test('calculateProfileCompletion identifies missing profile details', () => {
  const user: User = {
    id: 'u1',
    fullName: 'Aarav Mehta',
    email: 'aarav@example.com',
    phone: '',
    location: 'Pune, India',
    headline: 'Senior Full-Stack Engineer',
    yearsExperience: 4,
    bio: 'Too short',
    skills: ['C#', 'React'],
    linkedInUrl: '',
    portfolioUrl: '',
    avatarUrl: '',
    role: 'user',
    preferences: {
      preferredRoles: ['Senior .NET Developer'],
      preferredLocations: ['Pune'],
      minSalaryLpa: 12,
      workModes: ['Hybrid'],
      employmentTypes: ['Full-time'],
    },
    notificationSettings: {
      emailJobAlerts: true,
      emailApplicationUpdates: true,
      emailWeeklyDigest: false,
      inAppMatchAlerts: true,
      inAppInterviewReminders: true,
      inAppAutoApplyUpdates: true,
      profileDiscoverable: true,
      shareAnalyticsDemo: false,
    },
    createdAt: '2026-01-01',
  };

  const result = calculateProfileCompletion(user, false);
  assert.equal(result.completedCount, 3);
  assert.equal(result.percentage, 38);
  assert.ok(result.missingItems.includes('Primary resume uploaded'));
});

test('getApplicationStatusSummary aggregates statuses properly', () => {
  const apps: Application[] = [
    { id: '1', status: 'Applied' } as Application,
    { id: '2', status: 'Assessment' } as Application,
    { id: '3', status: 'Under Review' } as Application,
    { id: '4', status: 'Interview Scheduled' } as Application,
    { id: '5', status: 'Offered' } as Application,
  ];
  const summary = getApplicationStatusSummary(apps);
  assert.equal(summary.find((s) => s.status === 'Under Review')?.count, 2);
  assert.equal(summary.find((s) => s.status === 'Interview')?.count, 1);
});

test('isValidResumeFile validates PDF and DOCX only', () => {
  assert.equal(isValidResumeFile('resume.PDF').fileType, 'PDF');
  assert.equal(isValidResumeFile('cv_2026.docx').fileType, 'DOCX');
  assert.equal(isValidResumeFile('malware.exe').valid, false);
});

test('sanitizeExternalUrl rejects javascript: protocol', () => {
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '#');
  assert.equal(sanitizeExternalUrl('https://jobpilot.example/apply'), 'https://jobpilot.example/apply');
});
