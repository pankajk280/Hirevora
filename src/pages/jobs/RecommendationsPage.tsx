import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, ArrowUpRight } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { recommendationService } from '../../services/recommendationService';
import { EmptyState } from '../../components/common/EmptyState';

const THRESHOLDS = [0, 75, 85, 90];

export const RecommendationsPage: React.FC = () => {
  const jobs = useAppStore((s) => s.jobs);
  const user = useAppStore((s) => s.user);
  const savedJobIds = useAppStore((s) => s.savedJobIds);
  const applications = useAppStore((s) => s.applications);
  const toggleSaveJob = useAppStore((s) => s.toggleSaveJob);
  const applyToJob = useAppStore((s) => s.applyToJob);

  const [minMatch, setMinMatch] = useState(80);
  const appliedIds = useMemo(() => new Set(applications.map((a) => a.jobId)), [applications]);

  const items = useMemo(
    () => recommendationService.getRecommendations(jobs, user?.skills ?? [], minMatch),
    [jobs, user?.skills, minMatch]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            AI Recommendations
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Ranked opportunities aligned to your skills. Match percentages are illustrative demo values, not real AI calculations.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800" role="group" aria-label="Filter by minimum match score">
          {THRESHOLDS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setMinMatch(t)}
              className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium tabular-nums transition-colors whitespace-nowrap ${
                minMatch === t
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {t === 0 ? 'All' : `${t}%+`}
            </button>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<ArrowUpRight className="h-5 w-5" />}
          title="No roles meet this match threshold"
          description="Lower the minimum percentage filter to inspect additional opportunities."
          actionLabel="Show all matches"
          onAction={() => setMinMatch(0)}
        />
      ) : (
        <div className="space-y-4">
          {items.map(({ job, matchedSkills, missingSkills, recommendationReason }) => {
            const isSaved = savedJobIds.includes(job.id);
            const applied = appliedIds.has(job.id);

            return (
              <article
                key={job.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <Link
                        to={`/jobs/${job.id}`}
                        className="font-display text-lg font-semibold text-slate-950 hover:text-indigo-700 dark:text-white dark:hover:text-indigo-400"
                      >
                        {job.title}
                      </Link>
                      <span className="text-sm text-slate-500 dark:text-slate-400">
                        {job.companyName} · {job.location} · {job.workMode}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                      {job.salaryDisplay} · {job.experienceDisplay} · Posted {job.postedLabel}
                    </p>
                  </div>

                  <div className="w-full sm:w-44 shrink-0">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-slate-500 dark:text-slate-400">Demo match</span>
                      <span className="font-mono text-lg font-bold tabular-nums text-indigo-700 dark:text-indigo-400">
                        {job.matchScore}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-indigo-600"
                        style={{ width: `${job.matchScore}%` }}
                      />
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-700 dark:text-slate-300">{recommendationReason}</p>

                <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-3 dark:border-slate-800">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Matched skills</p>
                    <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-400">
                      {matchedSkills.length > 0 ? matchedSkills.join(' · ') : 'None yet'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Missing skills</p>
                    <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">
                      {missingSkills.length > 0 ? missingSkills.join(' · ') : 'No gaps detected'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Suggested to learn</p>
                    <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                      {job.suggestedSkillsToLearn.length > 0 ? job.suggestedSkillsToLearn.join(' · ') : 'Ready to apply'}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => toggleSaveJob(job.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {isSaved ? <BookmarkCheck className="h-3.5 w-3.5 text-indigo-600" /> : <Bookmark className="h-3.5 w-3.5" />}
                    {isSaved ? 'Saved' : 'Save Job'}
                  </button>
                  <Link
                    to={`/jobs/${job.id}`}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    View Details
                  </Link>
                  <button
                    type="button"
                    disabled={applied}
                    onClick={() => applyToJob(job.id)}
                    className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-500 dark:disabled:bg-slate-800 dark:disabled:text-slate-400"
                  >
                    {applied ? 'Applied' : 'Apply Now'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
