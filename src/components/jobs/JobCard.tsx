import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, ArrowUpRight } from 'lucide-react';
import type { Job } from '../../types';
import { useAppStore } from '../../store/useAppStore';

interface JobCardProps {
  job: Job;
  showApply?: boolean;
  onApply?: (job: Job) => void;
  applied?: boolean;
  extraNote?: string;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  showApply = false,
  onApply,
  applied = false,
  extraNote,
}) => {
  const companies = useAppStore((s) => s.companies);
  const savedJobIds = useAppStore((s) => s.savedJobIds);
  const toggleSaveJob = useAppStore((s) => s.toggleSaveJob);

  const company = companies.find((c) => c.id === job.companyId);
  const isSaved = savedJobIds.includes(job.id);

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3.5">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                company?.accentBg ?? 'bg-indigo-50 dark:bg-indigo-950/60'
              } ${company?.accentText ?? 'text-indigo-700 dark:text-indigo-300'}`}
              aria-hidden="true"
            >
              {company?.initials ?? job.companyName.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <Link
                to={`/jobs/${job.id}`}
                className="block truncate font-display text-base font-semibold text-slate-950 hover:text-indigo-700 dark:text-white dark:hover:text-indigo-400"
              >
                {job.title}
              </Link>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600 dark:text-slate-400">
                <span className="font-medium text-slate-700 dark:text-slate-300">{job.companyName}</span>
                <span aria-hidden="true">·</span>
                <span>{job.location}</span>
                <span aria-hidden="true">·</span>
                <span>{job.workMode}</span>
              </div>
            </div>
          </div>

          <div className="shrink-0 text-right">
            <p className="font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-400">
              {job.matchScore}% match
            </p>
            <p className="text-[11px] text-slate-400 dark:text-slate-500">Demo score</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
          <span className="font-mono font-medium tabular-nums text-slate-900 dark:text-slate-200">
            {job.salaryDisplay}
          </span>
          <span aria-hidden="true">·</span>
          <span>{job.experienceDisplay}</span>
          <span aria-hidden="true">·</span>
          <span>{job.employmentType}</span>
          <span aria-hidden="true">·</span>
          <span>Posted {job.postedLabel}</span>
        </div>

        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          {job.requiredSkills.join(' · ')}
        </p>

        {extraNote && (
          <p className="mt-2.5 border-t border-slate-100 pt-2.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
            {extraNote}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
        <button
          type="button"
          onClick={() => toggleSaveJob(job.id)}
          aria-label={isSaved ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
            isSaved
              ? 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300'
              : 'border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          {isSaved ? (
            <>
              <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Saved
            </>
          ) : (
            <>
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              Save Job
            </>
          )}
        </button>

        <div className="flex items-center gap-2">
          <Link
            to={`/jobs/${job.id}`}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          {showApply && onApply && (
            <button
              type="button"
              onClick={() => onApply(job)}
              disabled={applied}
              className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-500 whitespace-nowrap dark:disabled:bg-slate-800 dark:disabled:text-slate-400"
            >
              {applied ? 'Applied' : 'Apply Now'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
