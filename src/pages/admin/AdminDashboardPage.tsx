import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Check, X, Plus } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

type AdminTab = 'overview' | 'sources' | 'companies' | 'listings' | 'verification' | 'logs';

const WEEKLY_ACTIVITY = [
  { day: 'Mon', applications: 18 },
  { day: 'Tue', applications: 24 },
  { day: 'Wed', applications: 31 },
  { day: 'Thu', applications: 27 },
  { day: 'Fri', applications: 36 },
  { day: 'Sat', applications: 15 },
  { day: 'Sun', applications: 21 },
];

export const AdminDashboardPage: React.FC = () => {
  const jobs = useAppStore((s) => s.jobs);
  const companies = useAppStore((s) => s.companies);
  const jobSources = useAppStore((s) => s.jobSources);
  const adminLogs = useAppStore((s) => s.adminLogs);
  const verifyJobListing = useAppStore((s) => s.verifyJobListing);
  const toggleJobSource = useAppStore((s) => s.toggleJobSource);
  const toggleCompanyVerified = useAppStore((s) => s.toggleCompanyVerified);
  const addCompanyListing = useAppStore((s) => s.addCompanyListing);
  const theme = useAppStore((s) => s.theme);

  const [tab, setTab] = useState<AdminTab>('overview');
  const [companyName, setCompanyName] = useState('');
  const [companyIndustry, setCompanyIndustry] = useState('');
  const [companyHq, setCompanyHq] = useState('');

  const activeJobs = jobs.filter((j) => j.status === 'Active').length;
  const expiredJobs = jobs.filter((j) => j.status === 'Expired').length;
  const pendingJobs = jobs.filter((j) => j.status === 'Pending Review');

  const handleAddCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim()) return;
    const initials = companyName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join('');
    addCompanyListing({
      name: companyName.trim(),
      initials: initials || 'CO',
      accentBg: 'bg-indigo-50 dark:bg-indigo-950/60',
      accentText: 'text-indigo-700 dark:text-indigo-300',
      industry: companyIndustry.trim() || 'Technology',
      size: '100–250 employees',
      headquarters: companyHq.trim() || 'Bengaluru, India',
      website: 'https://example.com',
      description: 'Added via JobPilot Admin Demo Console.',
      verified: false,
    });
    setCompanyName('');
    setCompanyIndustry('');
    setCompanyHq('');
  };

  const tabs: Array<{ id: AdminTab; label: string }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'sources', label: 'Job Sources' },
    { id: 'companies', label: 'Companies' },
    { id: 'listings', label: 'Job Listings' },
    { id: 'verification', label: `Verification (${pendingJobs.length})` },
    { id: 'logs', label: 'Activity Logs' },
  ];

  const axisColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = theme === 'dark' ? '#1e293b' : '#f1f5f9';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          Admin Console
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Platform operations demo interface restricted to admin role accounts.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800" role="tablist" aria-label="Admin console sections">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`border-b-2 px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              tab === t.id
                ? 'border-indigo-600 text-indigo-700 dark:border-indigo-400 dark:text-indigo-300'
                : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
            {[
              { label: 'Total Users (Demo)', value: 1284 },
              { label: 'Total Jobs', value: jobs.length },
              { label: 'Active Jobs', value: activeJobs },
              { label: 'Expired Jobs', value: expiredJobs },
              { label: 'Awaiting Verification', value: pendingJobs.length },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
                <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-slate-950 dark:text-white">
                  {stat.value.toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
              Application Activity (7-Day Demo Snapshot)
            </h2>
            <div className="mt-6 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={WEEKLY_ACTIVITY} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: axisColor, fontSize: 12 }} axisLine={{ stroke: gridColor }} tickLine={false} />
                  <YAxis tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '8px',
                      border: theme === 'dark' ? '1px solid #334155' : '1px solid #e2e8f0',
                      backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
                      fontSize: '12px',
                    }}
                  />
                  <Area type="monotone" dataKey="applications" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.12} strokeWidth={2} isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>
      )}

      {tab === 'sources' && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
                  <th className="px-6 py-3">Source Name</th>
                  <th className="px-6 py-3">Region</th>
                  <th className="px-6 py-3">Imported Jobs</th>
                  <th className="px-6 py-3">Last Sync</th>
                  <th className="px-6 py-3 text-right">Enabled</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {jobSources.map((src) => (
                  <tr key={src.id}>
                    <td className="px-6 py-3.5 font-medium text-slate-900 dark:text-slate-100">{src.name}</td>
                    <td className="px-6 py-3.5 text-slate-600 dark:text-slate-400">{src.region}</td>
                    <td className="px-6 py-3.5 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">{src.jobsImported}</td>
                    <td className="px-6 py-3.5 text-xs text-slate-500">{src.lastSync}</td>
                    <td className="px-6 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => toggleJobSource(src.id)}
                        className={`rounded-lg border px-3 py-1 text-xs font-medium ${
                          src.enabled
                            ? 'border-emerald-200 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-900 dark:text-emerald-400'
                            : 'border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400'
                        }`}
                      >
                        {src.enabled ? 'Enabled' : 'Disabled'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'companies' && (
        <div className="space-y-6">
          <form onSubmit={handleAddCompany} className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-4 dark:border-slate-800 dark:bg-slate-900">
            <input type="text" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Company name" aria-label="New company name" className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            <input type="text" value={companyIndustry} onChange={(e) => setCompanyIndustry(e.target.value)} placeholder="Industry" aria-label="New company industry" className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            <input type="text" value={companyHq} onChange={(e) => setCompanyHq(e.target.value)} placeholder="Headquarters" aria-label="New company headquarters" className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            <button type="submit" className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Company
            </button>
          </form>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
                    <th className="px-6 py-3">Company</th>
                    <th className="px-6 py-3">Industry</th>
                    <th className="px-6 py-3">Headquarters</th>
                    <th className="px-6 py-3 text-right">Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {companies.map((c) => (
                    <tr key={c.id}>
                      <td className="px-6 py-3.5 font-medium text-slate-900 dark:text-slate-100">{c.name}</td>
                      <td className="px-6 py-3.5 text-slate-600 dark:text-slate-400">{c.industry}</td>
                      <td className="px-6 py-3.5 text-slate-600 dark:text-slate-400">{c.headquarters}</td>
                      <td className="px-6 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => toggleCompanyVerified(c.id)}
                          className={`rounded-lg border px-3 py-1 text-xs font-medium ${
                            c.verified
                              ? 'border-emerald-200 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-900 dark:text-emerald-400'
                              : 'border-amber-200 text-amber-700 hover:bg-amber-50 dark:border-amber-900 dark:text-amber-400'
                          }`}
                        >
                          {c.verified ? 'Verified' : 'Verify'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {(tab === 'listings' || tab === 'verification') && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
                  <th className="px-6 py-3">Job Title</th>
                  <th className="px-6 py-3">Company</th>
                  <th className="px-6 py-3">Source</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {(tab === 'verification' ? pendingJobs : jobs).map((job) => (
                  <tr key={job.id}>
                    <td className="px-6 py-3.5 font-medium text-slate-900 dark:text-slate-100">{job.title}</td>
                    <td className="px-6 py-3.5 text-slate-600 dark:text-slate-400">{job.companyName}</td>
                    <td className="px-6 py-3.5 text-xs text-slate-500">{job.source}</td>
                    <td className="px-6 py-3.5 text-xs font-medium text-slate-700 dark:text-slate-300">{job.status}</td>
                    <td className="px-6 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        {job.status !== 'Active' && (
                          <button
                            type="button"
                            onClick={() => verifyJobListing(job.id, 'Active')}
                            className="inline-flex items-center gap-1 rounded-md border border-emerald-200 px-2.5 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-50 dark:border-emerald-900 dark:text-emerald-400"
                          >
                            <Check className="h-3 w-3" aria-hidden="true" />
                            Approve
                          </button>
                        )}
                        {job.status !== 'Expired' && (
                          <button
                            type="button"
                            onClick={() => verifyJobListing(job.id, 'Expired')}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400"
                          >
                            <X className="h-3 w-3" aria-hidden="true" />
                            Expire
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {tab === 'verification' && pendingJobs.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                      All listings are verified — no pending items remaining.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'logs' && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
                  <th className="px-6 py-3">Action</th>
                  <th className="px-6 py-3">Target</th>
                  <th className="px-6 py-3">Actor</th>
                  <th className="px-6 py-3">Category</th>
                  <th className="px-6 py-3 text-right">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {adminLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="px-6 py-3.5 font-medium text-slate-900 dark:text-slate-100">{log.action}</td>
                    <td className="px-6 py-3.5 text-slate-600 dark:text-slate-400">{log.target}</td>
                    <td className="px-6 py-3.5 text-xs text-slate-600 dark:text-slate-400">{log.actor}</td>
                    <td className="px-6 py-3.5 text-xs text-slate-500">{log.category}</td>
                    <td className="px-6 py-3.5 text-right font-mono text-xs tabular-nums text-slate-500">{log.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
