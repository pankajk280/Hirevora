import type {
  Application,
  ApplicationStatus,
  Job,
  JobFilterCriteria,
  PaginatedResult,
  User,
} from '../types';

export interface ProfileCompletionResult {
  percentage: number;
  completedCount: number;
  totalCount: number;
  missingItems: string[];
}

export interface JobCompatibilityBreakdown {
  matchedSkills: string[];
  missingSkills: string[];
  skillCoveragePercent: number;
}

export function normalizeText(value: string): string {
  return value.trim().toLowerCase();
}

export function filterAndSortJobs(
  jobs: Job[],
  filters: JobFilterCriteria,
  nowMs: number = Date.now()
): Job[] {
  const q = normalizeText(filters.query);
  const loc = normalizeText(filters.location);
  const skill = normalizeText(filters.skill);
  const company = normalizeText(filters.company);

  const maxAgeDays: Record<JobFilterCriteria['datePosted'], number | null> = {
    all: null,
    '24h': 1,
    '7d': 7,
    '14d': 14,
    '30d': 30,
  };
  const ageLimit = maxAgeDays[filters.datePosted];

  const filtered = jobs.filter((job) => {
    if (job.status !== 'Active') return false;

    if (q) {
      const haystack = [
        job.title,
        job.companyName,
        job.location,
        job.description,
        ...job.requiredSkills,
        ...job.preferredSkills,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    if (loc && loc !== 'all') {
      const jobLoc = `${job.location} ${job.country}`.toLowerCase();
      if (!jobLoc.includes(loc)) return false;
    }

    if (filters.workMode && filters.workMode !== 'all') {
      if (job.workMode !== filters.workMode) return false;
    }

    if (filters.experienceLevel && filters.experienceLevel !== 'all') {
      if (job.experienceLevel !== filters.experienceLevel) return false;
    }

    if (filters.minSalaryLpa > 0 && job.salaryMaxLpa < filters.minSalaryLpa) {
      return false;
    }

    if (filters.employmentType && filters.employmentType !== 'all') {
      if (job.employmentType !== filters.employmentType) return false;
    }

    if (skill && skill !== 'all') {
      const hasSkill = [...job.requiredSkills, ...job.preferredSkills].some(
        (s) => s.toLowerCase() === skill || s.toLowerCase().includes(skill)
      );
      if (!hasSkill) return false;
    }

    if (company && company !== 'all') {
      if (!job.companyName.toLowerCase().includes(company)) return false;
    }

    if (ageLimit !== null) {
      const postedMs = Date.parse(job.postedDate);
      if (!Number.isNaN(postedMs)) {
        const diffDays = (nowMs - postedMs) / (1000 * 60 * 60 * 24);
        if (diffDays > ageLimit) return false;
      }
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sortBy === 'newest') {
      return Date.parse(b.postedDate) - Date.parse(a.postedDate);
    }
    if (filters.sortBy === 'salary') {
      return b.salaryMaxLpa - a.salaryMaxLpa;
    }
    return b.matchScore - a.matchScore;
  });
}

export function paginateItems<T>(
  items: T[],
  page: number,
  pageSize: number
): PaginatedResult<T> {
  const safePageSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(items.length / safePageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * safePageSize;

  return {
    items: items.slice(start, start + safePageSize),
    total: items.length,
    page: safePage,
    pageSize: safePageSize,
    totalPages,
  };
}

export function computeSkillCompatibility(
  requiredSkills: string[],
  userSkills: string[]
): JobCompatibilityBreakdown {
  const normalizedUser = new Set(userSkills.map((s) => normalizeText(s)));
  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const skill of requiredSkills) {
    if (normalizedUser.has(normalizeText(skill))) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  }

  const total = requiredSkills.length;
  const skillCoveragePercent =
    total === 0 ? 100 : Math.round((matchedSkills.length / total) * 100);

  return { matchedSkills, missingSkills, skillCoveragePercent };
}

export function calculateProfileCompletion(
  user: User,
  hasResume: boolean
): ProfileCompletionResult {
  const checks: Array<{ label: string; done: boolean }> = [
    { label: 'Full name & headline', done: Boolean(user.fullName.trim() && user.headline.trim()) },
    { label: 'Contact phone number', done: Boolean(user.phone.trim()) },
    { label: 'Current location', done: Boolean(user.location.trim()) },
    { label: 'At least 4 core skills', done: user.skills.length >= 4 },
    { label: 'Professional summary', done: user.bio.trim().length >= 30 },
    { label: 'LinkedIn or portfolio link', done: Boolean(user.linkedInUrl.trim() || user.portfolioUrl.trim()) },
    { label: 'Target job preferences', done: user.preferences.preferredRoles.length > 0 && user.preferences.preferredLocations.length > 0 },
    { label: 'Primary resume uploaded', done: hasResume },
  ];

  const completedCount = checks.filter((c) => c.done).length;
  const missingItems = checks.filter((c) => !c.done).map((c) => c.label);
  const percentage = Math.round((completedCount / checks.length) * 100);

  return {
    percentage,
    completedCount,
    totalCount: checks.length,
    missingItems,
  };
}

export function getApplicationStatusSummary(applications: Application[]): Array<{
  status: string;
  count: number;
  fill: string;
}> {
  const buckets: Record<string, number> = {
    Applied: 0,
    'Under Review': 0,
    Interview: 0,
    Offered: 0,
    Rejected: 0,
  };

  for (const app of applications) {
    if (app.status === 'Applied') buckets.Applied += 1;
    else if (app.status === 'Under Review' || app.status === 'Assessment') buckets['Under Review'] += 1;
    else if (app.status === 'Interview Scheduled') buckets.Interview += 1;
    else if (app.status === 'Offered') buckets.Offered += 1;
    else if (app.status === 'Rejected' || app.status === 'Withdrawn') buckets.Rejected += 1;
  }

  return [
    { status: 'Applied', count: buckets.Applied, fill: '#4f46e5' },
    { status: 'Under Review', count: buckets['Under Review'], fill: '#0284c7' },
    { status: 'Interview', count: buckets.Interview, fill: '#0d9488' },
    { status: 'Offered', count: buckets.Offered, fill: '#16a34a' },
    { status: 'Rejected', count: buckets.Rejected, fill: '#94a3b8' },
  ];
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function isValidResumeFile(fileName: string): { valid: boolean; fileType?: 'PDF' | 'DOCX'; error?: string } {
  const lower = fileName.trim().toLowerCase();
  if (lower.endsWith('.pdf')) return { valid: true, fileType: 'PDF' };
  if (lower.endsWith('.docx')) return { valid: true, fileType: 'DOCX' };
  return { valid: false, error: 'Please select a valid PDF or DOCX resume file.' };
}

export function formatGreeting(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function getStatusBadgeClasses(status: ApplicationStatus): string {
  switch (status) {
    case 'Offered':
      return 'text-emerald-700 dark:text-emerald-400';
    case 'Interview Scheduled':
      return 'text-teal-700 dark:text-teal-400';
    case 'Assessment':
      return 'text-amber-700 dark:text-amber-400';
    case 'Under Review':
      return 'text-sky-700 dark:text-sky-400';
    case 'Applied':
      return 'text-indigo-700 dark:text-indigo-400';
    case 'Rejected':
    case 'Withdrawn':
      return 'text-slate-500 dark:text-slate-400';
    case 'Saved':
    default:
      return 'text-slate-700 dark:text-slate-300';
  }
}

export function sanitizeExternalUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '#';
  } catch {
    return '#';
  }
}
