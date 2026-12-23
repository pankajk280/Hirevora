import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { jobService } from '../../services/jobService';
import { paginateItems } from '../../utils/jobUtils';
import type { JobFilterCriteria } from '../../types';
import { JobCard } from '../../components/jobs/JobCard';
import { EmptyState } from '../../components/common/EmptyState';

const INITIAL_FILTERS: JobFilterCriteria = {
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

const PAGE_SIZE = 6;

export const FindJobsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const jobs = useAppStore((s) => s.jobs);
  const applications = useAppStore((s) => s.applications);
  const applyToJob = useAppStore((s) => s.applyToJob);

  const [filters, setFilters] = useState<JobFilterCriteria>({
    ...INITIAL_FILTERS,
    query: searchParams.get('q') ?? '',
  });
  const [showFilters, setShowFilters] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const paramQ = searchParams.get('q');
    if (paramQ !== null && paramQ !== filters.query) {
      setFilters((prev) => ({ ...prev, query: paramQ }));
      setPage(1);
    }
  }, [searchParams]);

  const uniqueSkills = useMemo(() => jobService.getAllUniqueSkills(jobs), [jobs]);
  const uniqueCompanies = useMemo(
    () => Array.from(new Set(jobs.map((j) => j.companyName))).sort(),
    [jobs]
  );

  const filteredJobs = useMemo(() => jobService.searchJobs(jobs, filters), [jobs, filters]);
  const paginated = useMemo(() => paginateItems(filteredJobs, page, PAGE_SIZE), [filteredJobs, page]);
  const appliedJobIds = useMemo(() => new Set(applications.map((a) => a.jobId)), [applications]);

  const updateFilter = <K extends keyof JobFilterCriteria>(key: K, value: JobFilterCriteria[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
    if (key === 'query') {
      const nextParams = new URLSearchParams(searchParams);
      if (String(value).trim()) nextParams.set('q', String(value));
      else nextParams.delete('q');
      setSearchParams(nextParams, { replace: true });
    }
  };

  const handleReset = () => {
    setFilters(INITIAL_FILTERS);
    setPage(1);
    setSearchParams({}, { replace: true });
  };

  const activeFilterCount = [
    filters.location !== 'all',
    filters.workMode !== 'all',
    filters.experienceLevel !== 'all',
    filters.minSalaryLpa > 0,
    filters.employmentType !== 'all',
    filters.skill !== 'all',
    filters.datePosted !== 'all',
    filters.company !== 'all',
  ].filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Find Jobs
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Search curated demo roles across India and international remote hubs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
            {activeFilterCount > 0 && (
              <span className="font-mono text-indigo-700 dark:text-indigo-400">({activeFilterCount})</span>
            )}
          </button>

          <label className="sr-only" htmlFor="sort-jobs">
            Sort jobs by
          </label>
          <select
            id="sort-jobs"
            value={filters.sortBy}
            onChange={(e) => updateFilter('sortBy', e.target.value as JobFilterCriteria['sortBy'])}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="match">Sort: Best Match (Demo)</option>
            <option value="newest">Sort: Most Recent</option>
            <option value="salary">Sort: Highest Salary</option>
          </select>
        </div>
      </div>

      {/* Search & Multi-facet Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filters.query}
              onChange={(e) => updateFilter('query', e.target.value)}
              placeholder="Job title, keyword, or skill (e.g. .NET, React, Azure)..."
              aria-label="Filter jobs by keyword"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          {(activeFilterCount > 0 || filters.query) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>

        {showFilters && (
          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
            <div>
              <label htmlFor="filter-location" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Location
              </label>
              <select
                id="filter-location"
                value={filters.location}
                onChange={(e) => updateFilter('location', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="all">All Locations</option>
                <option value="pune">Pune, India</option>
                <option value="bengaluru">Bengaluru, India</option>
                <option value="hyderabad">Hyderabad, India</option>
                <option value="mumbai">Mumbai, India</option>
                <option value="germany">Germany (Remote)</option>
                <option value="united kingdom">United Kingdom</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-workmode" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Work mode
              </label>
              <select
                id="filter-workmode"
                value={filters.workMode}
                onChange={(e) => updateFilter('workMode', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="all">Any Mode</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-exp" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Experience level
              </label>
              <select
                id="filter-exp"
                value={filters.experienceLevel}
                onChange={(e) => updateFilter('experienceLevel', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="all">All Levels</option>
                <option value="Entry (0–2 yrs)">Entry (0–2 yrs)</option>
                <option value="Mid (2–4 yrs)">Mid (2–4 yrs)</option>
                <option value="Senior (4–7 yrs)">Senior (4–7 yrs)</option>
                <option value="Lead (7+ yrs)">Lead (7+ yrs)</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-salary" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Minimum salary (INR eq.)
              </label>
              <select
                id="filter-salary"
                value={String(filters.minSalaryLpa)}
                onChange={(e) => updateFilter('minSalaryLpa', Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="0">Any Salary</option>
                <option value="12">₹12+ LPA</option>
                <option value="18">₹18+ LPA</option>
                <option value="24">₹24+ LPA</option>
                <option value="50">₹50+ LPA (Global)</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-type" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Employment type
              </label>
              <select
                id="filter-type"
                value={filters.employmentType}
                onChange={(e) => updateFilter('employmentType', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="all">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Contract">Contract</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-skill" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Skill
              </label>
              <select
                id="filter-skill"
                value={filters.skill}
                onChange={(e) => updateFilter('skill', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="all">All Skills</option>
                {uniqueSkills.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-date" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Date posted
              </label>
              <select
                id="filter-date"
                value={filters.datePosted}
                onChange={(e) => updateFilter('datePosted', e.target.value as JobFilterCriteria['datePosted'])}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="all">Any Time</option>
                <option value="24h">Last 24 hours</option>
                <option value="7d">Last 7 days</option>
                <option value="14d">Last 14 days</option>
                <option value="30d">Last 30 days</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-company" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Company
              </label>
              <select
                id="filter-company"
                value={filters.company}
                onChange={(e) => updateFilter('company', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="all">All Companies</option>
                {uniqueCompanies.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>
          Showing <span className="font-mono font-medium tabular-nums text-slate-900 dark:text-slate-200">{paginated.items.length}</span> of{' '}
          <span className="font-mono font-medium tabular-nums text-slate-900 dark:text-slate-200">{filteredJobs.length}</span> matching roles
        </span>
        <span>Match scores are illustrative demo values</span>
      </div>

      {/* Job Grid or Empty State */}
      {paginated.items.length === 0 ? (
        <EmptyState
          icon={<Search className="h-5 w-5" />}
          title="No jobs match your filters"
          description="Try broadening your location, salary threshold, or keyword search to see more opportunities."
          actionLabel="Clear all filters"
          onAction={handleReset}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {paginated.items.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              showApply
              applied={appliedJobIds.has(job.id)}
              onApply={(j) => applyToJob(j.id)}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {paginated.totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Page <span className="font-mono tabular-nums">{paginated.page}</span> of{' '}
            <span className="font-mono tabular-nums">{paginated.totalPages}</span>
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={paginated.page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Previous
            </button>
            <button
              type="button"
              disabled={paginated.page >= paginated.totalPages}
              onClick={() => setPage((p) => Math.min(paginated.totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
