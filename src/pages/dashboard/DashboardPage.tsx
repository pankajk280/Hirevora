import React from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';
import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import {
  calculateProfileCompletion,
  formatGreeting,
  getApplicationStatusSummary,
  getStatusBadgeClasses,
} from '../../utils/jobUtils';
import { JobCard } from '../../components/jobs/JobCard';

export const DashboardPage: React.FC = () => {
  const user = useAppStore((s) => s.user);
  const jobs = useAppStore((s) => s.jobs);
  const applications = useAppStore((s) => s.applications);
  const resumes = useAppStore((s) => s.resumes);
  const applyToJob = useAppStore((s) => s.applyToJob);
  const theme = useAppStore((s) => s.theme);

  const activeJobs = jobs.filter((j) => j.status === 'Active');
  const recommendedJobs = [...activeJobs]
    .filter((j) => j.matchScore >= 82)
    .sort((a, b) => b.matchScore - a.matchScore);
  const submittedCount = applications.filter((a) => a.status !== 'Saved').length;
  const interviewsCount = applications.filter((a) => a.status === 'Interview Scheduled').length;
  const chartData = getApplicationStatusSummary(applications);
  const completion = user ? calculateProfileCompletion(user, resumes.length > 0) : null;
  const appliedJobIds = new Set(applications.map((a) => a.jobId));

  const greeting = formatGreeting();
  const firstName = user?.fullName?.split(' ')[0] ?? 'there';

  const stats = [
    {
      label: 'Total Jobs Discovered',
      value: activeJobs.length,
      detail: 'Active India & global listings',
    },
    {
      label: 'Recommended Jobs',
      value: recommendedJobs.length,
      detail: '82%+ illustrative match score',
    },
    {
      label: 'Applications Submitted',
      value: submittedCount,
      detail: `${applications.filter((a) => a.status === 'Offered').length} offer recorded (demo)`,
    },
    {
      label: 'Interviews Scheduled',
      value: interviewsCount,
      detail: 'Upcoming rounds tracked',
    },
  ];

  const axisColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = theme === 'dark' ? '#1e293b' : '#f1f5f9';

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {greeting}, {firstName}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Here’s an overview of your job search.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            to="/jobs"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 whitespace-nowrap"
          >
            Find Jobs
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <section aria-label="Job search summary metrics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
            <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-slate-950 dark:text-white">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{stat.detail}</p>
          </div>
        ))}
      </section>

      {/* Chart + Profile Completion */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Application Overview
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Distribution across current tracked statuses (demo data)
              </p>
            </div>
            <Link
              to="/applications"
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
            >
              Open tracker
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 h-64 w-full" data-testid="application-overview-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="status"
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: theme === 'dark' ? 'rgba(30,41,59,0.5)' : 'rgba(241,245,249,0.8)' }}
                  contentStyle={{
                    borderRadius: '8px',
                    border: theme === 'dark' ? '1px solid #334155' : '1px solid #e2e8f0',
                    backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
                    color: theme === 'dark' ? '#f1f5f9' : '#0f172a',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={48} isAnimationActive={false}>
                  {chartData.map((entry) => (
                    <Cell key={entry.status} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Profile Completion
              </h2>
              <span className="font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-400">
                {completion?.percentage ?? 0}%
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {completion?.completedCount} of {completion?.totalCount} profile details complete
            </p>

            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${completion?.percentage ?? 0}%` }}
              />
            </div>

            {completion && completion.missingItems.length > 0 ? (
              <div className="mt-5 space-y-2.5">
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Missing profile information
                </p>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  {completion.missingItems.slice(0, 4).map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Circle className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="mt-5 flex items-start gap-2.5 text-xs text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Your profile and primary resume are complete and ready for job matching.</span>
              </div>
            )}
          </div>

          <Link
            to={completion && completion.missingItems.includes('Primary resume uploaded') ? '/resume' : '/settings'}
            className="mt-6 block w-full rounded-lg border border-slate-200 px-3.5 py-2 text-center text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Update Profile Details
          </Link>
        </section>
      </div>

      {/* AI Job Recommendations */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
              AI Job Recommendations
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Match percentages shown are illustrative demo values based on your saved profile skills.
            </p>
          </div>
          <Link
            to="/recommendations"
            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
          >
            View all recommendations
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {recommendedJobs.slice(0, 4).map((job) => (
            <JobCard
              key={job.id}
              job={job}
              showApply
              applied={appliedJobIds.has(job.id)}
              onApply={(j) => applyToJob(j.id)}
            />
          ))}
        </div>
      </section>

      {/* Recent Applications Table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
              Recent Applications
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Latest activity across your pipeline
            </p>
          </div>
          <Link
            to="/applications"
            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
          >
            Manage all
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-400">
                <th className="px-6 py-3">Job Title</th>
                <th className="px-6 py-3">Company</th>
                <th className="px-6 py-3">Application Date</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {applications.slice(0, 5).map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <td className="px-6 py-3.5 font-medium text-slate-900 dark:text-slate-100">
                    {app.jobTitle}
                  </td>
                  <td className="px-6 py-3.5 text-slate-600 dark:text-slate-400">
                    {app.companyName}
                  </td>
                  <td className="px-6 py-3.5 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {app.appliedDate}
                  </td>
                  <td className="px-6 py-3.5 text-xs font-medium">
                    <span className={getStatusBadgeClasses(app.status)}>{app.status}</span>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <Link
                      to={`/jobs/${app.jobId}`}
                      className="text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                    >
                      View Job
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
