import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, Search } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { JobCard } from '../../components/jobs/JobCard';
import { EmptyState } from '../../components/common/EmptyState';

export const SavedJobsPage: React.FC = () => {
  const navigate = useNavigate();
  const jobs = useAppStore((s) => s.jobs);
  const savedJobIds = useAppStore((s) => s.savedJobIds);
  const applications = useAppStore((s) => s.applications);
  const applyToJob = useAppStore((s) => s.applyToJob);

  const [query, setQuery] = useState('');
  const [companyFilter, setCompanyFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  const savedJobs = useMemo(
    () => jobs.filter((j) => savedJobIds.includes(j.id)),
    [jobs, savedJobIds]
  );

  const companies = useMemo(
    () => Array.from(new Set(savedJobs.map((j) => j.companyName))).sort(),
    [savedJobs]
  );
  const locations = useMemo(
    () => Array.from(new Set(savedJobs.map((j) => j.location))).sort(),
    [savedJobs]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return savedJobs.filter((j) => {
      if (q && !`${j.title} ${j.companyName} ${j.requiredSkills.join(' ')}`.toLowerCase().includes(q)) {
        return false;
      }
      if (companyFilter !== 'all' && j.companyName !== companyFilter) return false;
      if (locationFilter !== 'all' && j.location !== locationFilter) return false;
      return true;
    });
  }, [savedJobs, query, companyFilter, locationFilter]);

  const appliedIds = useMemo(() => new Set(applications.map((a) => a.jobId)), [applications]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          Saved Jobs
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Shortlisted opportunities ready for review or application tracking.
        </p>
      </div>

      {savedJobs.length === 0 ? (
        <EmptyState
          icon={<Bookmark className="h-5 w-5" />}
          title="No saved jobs yet"
          description="Bookmark roles from Find Jobs or AI Recommendations to compare them side by side."
          actionLabel="Explore Find Jobs"
          onAction={() => navigate('/jobs')}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-900">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search saved jobs..."
                aria-label="Search saved jobs"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <select
              value={companyFilter}
              onChange={(e) => setCompanyFilter(e.target.value)}
              aria-label="Filter saved jobs by company"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="all">All Companies</option>
              {companies.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              aria-label="Filter saved jobs by location"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="all">All Locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={<Search className="h-5 w-5" />}
              title="No matching saved roles"
              description="Try clearing your search or company/location filters."
              actionLabel="Reset filters"
              onAction={() => {
                setQuery('');
                setCompanyFilter('all');
                setLocationFilter('all');
              }}
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {filtered.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  showApply
                  applied={appliedIds.has(job.id)}
                  onApply={(j) => applyToJob(j.id)}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
