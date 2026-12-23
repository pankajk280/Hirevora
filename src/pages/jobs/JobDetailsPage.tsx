import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Check,
  ExternalLink,
  FileText,
  X,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { computeSkillCompatibility, sanitizeExternalUrl } from '../../utils/jobUtils';
import { EmptyState } from '../../components/common/EmptyState';

export const JobDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const jobs = useAppStore((s) => s.jobs);
  const companies = useAppStore((s) => s.companies);
  const user = useAppStore((s) => s.user);
  const savedJobIds = useAppStore((s) => s.savedJobIds);
  const applications = useAppStore((s) => s.applications);
  const toggleSaveJob = useAppStore((s) => s.toggleSaveJob);
  const applyToJob = useAppStore((s) => s.applyToJob);

  const job = jobs.find((j) => j.id === id);

  if (!job) {
    return (
      <EmptyState
        icon={<FileText className="h-5 w-5" />}
        title="Job listing not found"
        description="This listing may have been removed or the link is outdated."
        actionLabel="Browse all jobs"
        onAction={() => navigate('/jobs')}
      />
    );
  }

  const company = companies.find((c) => c.id === job.companyId);
  const isSaved = savedJobIds.includes(job.id);
  const existingApp = applications.find((a) => a.jobId === job.id);
  const compat = computeSkillCompatibility(job.requiredSkills, user?.skills ?? []);
  const safeUrl = sanitizeExternalUrl(job.applyUrl);

  return (
    <div className="space-y-6">
      <Link
        to="/jobs"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Find Jobs
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main Specification Column */}
        <article className="space-y-6 lg:col-span-8">
          <header className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                    company?.accentBg ?? 'bg-indigo-50'
                  } ${company?.accentText ?? 'text-indigo-700'}`}
                  aria-hidden="true"
                >
                  {company?.initials ?? job.companyName.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {job.title}
                  </h1>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                    <span className="font-medium text-slate-800 dark:text-slate-200">{job.companyName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{job.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{job.workMode}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-lg font-semibold tabular-nums text-slate-950 dark:text-white">
                  {job.salaryDisplay}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {job.experienceDisplay} · {job.employmentType}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span>Posted {job.postedLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Source: {job.source}</span>
              <span aria-hidden="true">·</span>
              <a
                href={safeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-indigo-700 hover:underline dark:text-indigo-400"
              >
                Original application destination (sample link)
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </header>

          <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Job Description
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {job.description}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
              <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Responsibilities
              </h2>
              <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                {job.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
              <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Requirements
              </h2>
              <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                {job.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-slate-100 pt-5 sm:grid-cols-2 dark:border-slate-800">
              <div>
                <h2 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                  Required Skills
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {job.requiredSkills.join(' · ')}
                </p>
              </div>
              <div>
                <h2 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                  Preferred Skills
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {job.preferredSkills.join(' · ')}
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
              <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Benefits
              </h2>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
                {job.benefits.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            {company && (
              <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
                <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                  About {company.name}
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {company.industry} · {company.size} · HQ: {company.headquarters}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {company.description}
                </p>
              </div>
            )}
          </section>
        </article>

        {/* AI Job Analysis Panel */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                  AI Job Analysis
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Sample AI analysis (demo data)
                </p>
              </div>
              <span className="font-mono text-2xl font-bold tabular-nums text-indigo-700 dark:text-indigo-400">
                {job.matchScore}%
              </span>
            </div>

            <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              {[
                { label: 'Experience compatibility', value: job.experienceCompatibility },
                { label: 'Location compatibility', value: job.locationCompatibility },
                { label: 'Salary compatibility', value: job.salaryCompatibility },
              ].map((row) => (
                <div key={row.label}>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-600 dark:text-slate-400">{row.label}</span>
                    <span className="font-mono font-medium tabular-nums text-slate-900 dark:text-slate-100">
                      {row.value}%
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-indigo-600"
                      style={{ width: `${row.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-slate-800 dark:text-slate-200">Matched skills</p>
                {compat.matchedSkills.length > 0 ? (
                  <ul className="mt-2 space-y-1 text-xs text-emerald-700 dark:text-emerald-400">
                    {compat.matchedSkills.map((s) => (
                      <li key={s} className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 text-xs text-slate-500">No direct overlaps detected yet.</p>
                )}
              </div>

              <div>
                <p className="text-xs font-medium text-slate-800 dark:text-slate-200">Missing skills</p>
                {compat.missingSkills.length > 0 ? (
                  <ul className="mt-2 space-y-1 text-xs text-amber-700 dark:text-amber-400">
                    {compat.missingSkills.map((s) => (
                      <li key={s} className="flex items-center gap-1.5">
                        <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 text-xs text-slate-500">All listed required skills match your profile.</p>
                )}
              </div>
            </div>

            <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {job.aiSummaryDemo}
            </p>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => applyToJob(job.id)}
                disabled={Boolean(existingApp)}
                className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-600 dark:disabled:bg-slate-800 dark:disabled:text-slate-400"
              >
                {existingApp ? `Tracked (${existingApp.status})` : 'Apply Now (Demo Tracker)'}
              </button>

              <button
                type="button"
                onClick={() => toggleSaveJob(job.id)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {isSaved ? <BookmarkCheck className="h-4 w-4 text-indigo-600" /> : <Bookmark className="h-4 w-4" />}
                {isSaved ? 'Saved' : 'Save Job'}
              </button>

              <button
                type="button"
                onClick={() => navigate('/resume')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Analyse My Resume
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
