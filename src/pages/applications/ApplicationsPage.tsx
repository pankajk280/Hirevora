import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutList,
  Columns3,
  Search,
  X,
  Trash2,
  ExternalLink,
  Briefcase,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { Application, ApplicationStatus } from '../../types';
import { getStatusBadgeClasses } from '../../utils/jobUtils';
import { EmptyState } from '../../components/common/EmptyState';

const ALL_STATUSES: ApplicationStatus[] = [
  'Saved',
  'Applied',
  'Under Review',
  'Assessment',
  'Interview Scheduled',
  'Offered',
  'Rejected',
  'Withdrawn',
];

const KANBAN_COLUMNS: ApplicationStatus[] = [
  'Applied',
  'Under Review',
  'Assessment',
  'Interview Scheduled',
  'Offered',
  'Rejected',
];

export const ApplicationsPage: React.FC = () => {
  const applications = useAppStore((s) => s.applications);
  const updateStatus = useAppStore((s) => s.updateApplicationStatus);
  const updateNotes = useAppStore((s) => s.updateApplicationNotes);
  const deleteApplication = useAppStore((s) => s.deleteApplication);

  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table');
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ApplicationStatus>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftNotes, setDraftNotes] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return applications.filter((app) => {
      if (statusFilter !== 'all' && app.status !== statusFilter) return false;
      if (q && !`${app.jobTitle} ${app.companyName} ${app.location} ${app.notes}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [applications, query, statusFilter]);

  const selectedApp: Application | undefined = applications.find((a) => a.id === selectedId);

  const openDetails = (app: Application) => {
    setSelectedId(app.id);
    setDraftNotes(app.notes);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            My Applications
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Track status transitions, interview notes, and timeline events. Timeline entries represent demo data.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800" role="group" aria-label="Switch applications view">
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              viewMode === 'table'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <LayoutList className="h-3.5 w-3.5" aria-hidden="true" />
            Table
          </button>
          <button
            type="button"
            onClick={() => setViewMode('kanban')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              viewMode === 'kanban'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Columns3 className="h-3.5 w-3.5" aria-hidden="true" />
            Kanban
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row dark:border-slate-800 dark:bg-slate-900">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by job title, company, or notes..."
            aria-label="Search applications"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | ApplicationStatus)}
          aria-label="Filter applications by status"
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        >
          <option value="all">All Statuses ({applications.length})</option>
          {ALL_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st} ({applications.filter((a) => a.status === st).length})
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-5 w-5" />}
          title="No applications found"
          description="Apply to roles from Find Jobs or adjust your status filter."
          actionLabel="Reset filters"
          onAction={() => {
            setQuery('');
            setStatusFilter('all');
          }}
        />
      ) : viewMode === 'table' ? (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
                  <th className="px-5 py-3">Role &amp; Company</th>
                  <th className="px-5 py-3">Applied Date</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Notes</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filtered.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => openDetails(app)}
                        className="text-left font-medium text-slate-900 hover:text-indigo-700 dark:text-slate-100 dark:hover:text-indigo-400"
                      >
                        {app.jobTitle}
                      </button>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {app.companyName} · {app.location}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                      {app.appliedDate}
                    </td>
                    <td className="px-5 py-3.5">
                      <label className="sr-only" htmlFor={`status-${app.id}`}>
                        Status for {app.jobTitle}
                      </label>
                      <select
                        id={`status-${app.id}`}
                        value={app.status}
                        onChange={(e) => updateStatus(app.id, e.target.value as ApplicationStatus)}
                        className={`rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 ${getStatusBadgeClasses(app.status)}`}
                      >
                        {ALL_STATUSES.map((st) => (
                          <option key={st} value={st} className="text-slate-900 dark:text-slate-100">
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="max-w-xs truncate px-5 py-3.5 text-xs text-slate-600 dark:text-slate-400">
                      {app.notes || '—'}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => openDetails(app)}
                        className="text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {KANBAN_COLUMNS.map((col) => {
            const items = filtered.filter((a) => a.status === col);
            return (
              <section
                key={col}
                aria-label={`${col} column`}
                className="flex w-72 shrink-0 flex-col rounded-xl border border-slate-200 bg-slate-100/60 p-3 dark:border-slate-800 dark:bg-slate-900/50"
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <h2 className="text-xs font-semibold text-slate-800 dark:text-slate-200">{col}</h2>
                  <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {items.length}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {items.length === 0 ? (
                    <p className="rounded-lg border border-dashed border-slate-300 px-3 py-6 text-center text-xs text-slate-400 dark:border-slate-700">
                      No roles
                    </p>
                  ) : (
                    items.map((app) => (
                      <article
                        key={app.id}
                        className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                      >
                        <button
                          type="button"
                          onClick={() => openDetails(app)}
                          className="block w-full text-left text-sm font-semibold text-slate-900 hover:text-indigo-700 dark:text-white dark:hover:text-indigo-400"
                        >
                          {app.jobTitle}
                        </button>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {app.companyName} · {app.location}
                        </p>
                        <p className="mt-2 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                          {app.appliedDate} · {app.matchScore}% match
                        </p>
                        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 dark:border-slate-800">
                          <select
                            aria-label={`Move ${app.jobTitle} status`}
                            value={app.status}
                            onChange={(e) => updateStatus(app.id, e.target.value as ApplicationStatus)}
                            className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                          >
                            {ALL_STATUSES.map((st) => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => openDetails(app)}
                            className="text-[11px] font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                          >
                            Timeline
                          </button>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Application Detail & Timeline Slide-Over */}
      {selectedApp && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-xs"
          onClick={() => setSelectedId(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-detail-title"
        >
          <div
            className="flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <h2 id="app-detail-title" className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  {selectedApp.jobTitle}
                </h2>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                  {selectedApp.companyName} · {selectedApp.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close application details"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 flex-1">
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-slate-500 dark:text-slate-400">Applied date</p>
                  <p className="mt-1 font-mono font-medium tabular-nums text-slate-900 dark:text-slate-100">
                    {selectedApp.appliedDate}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400">Salary band</p>
                  <p className="mt-1 font-mono font-medium tabular-nums text-slate-900 dark:text-slate-100">
                    {selectedApp.salaryDisplay}
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="drawer-status" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Application status
                </label>
                <select
                  id="drawer-status"
                  value={selectedApp.status}
                  onChange={(e) => updateStatus(selectedApp.id, e.target.value as ApplicationStatus)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {ALL_STATUSES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="drawer-notes" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Notes
                </label>
                <textarea
                  id="drawer-notes"
                  rows={3}
                  value={draftNotes}
                  onChange={(e) => setDraftNotes(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={() => updateNotes(selectedApp.id, draftNotes)}
                  className="mt-2 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Save notes
                </button>
              </div>

              <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Activity Timeline
                  </h3>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Demo data
                  </span>
                </div>
                <ol className="space-y-4">
                  {selectedApp.timeline.map((ev, index) => (
                    <li key={ev.id} className="relative pl-5">
                      <span
                        className={`absolute left-0 top-1.5 h-2 w-2 rounded-full ${
                          index === selectedApp.timeline.length - 1
                            ? 'bg-indigo-600'
                            : 'bg-slate-300 dark:bg-slate-600'
                        }`}
                        aria-hidden="true"
                      />
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {ev.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        {ev.description}
                      </p>
                      <p className="mt-1 font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
                        {ev.timestamp}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  deleteApplication(selectedApp.id);
                  setSelectedId(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remove
              </button>
              <Link
                to={`/jobs/${selectedApp.jobId}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
              >
                View job listing
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
