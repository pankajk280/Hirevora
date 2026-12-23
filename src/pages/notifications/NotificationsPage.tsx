import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, CheckCheck, Trash2, Check } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { notificationService } from '../../services/notificationService';
import type { NotificationType } from '../../types';
import { EmptyState } from '../../components/common/EmptyState';

type FilterOption = 'all' | 'unread' | NotificationType;

const FILTER_TABS: Array<{ id: FilterOption; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
  { id: 'job_match', label: 'Job Matches' },
  { id: 'application_update', label: 'Applications' },
  { id: 'interview', label: 'Interviews' },
  { id: 'resume', label: 'Resume' },
  { id: 'auto_apply', label: 'Auto Apply' },
];

export const NotificationsPage: React.FC = () => {
  const notifications = useAppStore((s) => s.notifications);
  const markRead = useAppStore((s) => s.markNotificationRead);
  const markAllRead = useAppStore((s) => s.markAllNotificationsRead);
  const deleteNotification = useAppStore((s) => s.deleteNotification);

  const [filter, setFilter] = useState<FilterOption>('all');
  const unreadCount = notificationService.countUnread(notifications);
  const filtered = useMemo(
    () => notificationService.filterByType(notifications, filter),
    [notifications, filter]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {unreadCount} unread update{unreadCount === 1 ? '' : 's'} across job matches, interviews, and simulations.
          </p>
        </div>

        <button
          type="button"
          disabled={unreadCount === 0}
          onClick={markAllRead}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Mark all as read
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex gap-1.5 overflow-x-auto pb-1" role="group" aria-label="Filter notifications">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              filter === tab.id
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-5 w-5" />}
          title="No notifications here"
          description="You are caught up for this category."
          actionLabel={filter !== 'all' ? 'Show all notifications' : undefined}
          onAction={filter !== 'all' ? () => setFilter('all') : undefined}
        />
      ) : (
        <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {filtered.map((item) => (
            <article
              key={item.id}
              className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between ${
                !item.read ? 'bg-indigo-50/40 dark:bg-indigo-950/20' : ''
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-indigo-700 dark:text-indigo-400">
                    {notificationService.getTypeLabel(item.type)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{item.createdAt}</span>
                  {!item.read && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-slate-800 dark:text-slate-200">Unread</span>
                    </>
                  )}
                </div>
                <h2 className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{item.message}</p>
                {item.actionUrl && (
                  <Link
                    to={item.actionUrl}
                    onClick={() => markRead(item.id)}
                    className="mt-2 inline-block text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                  >
                    Open details
                  </Link>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!item.read && (
                  <button
                    type="button"
                    onClick={() => markRead(item.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Mark read
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => deleteNotification(item.id)}
                  aria-label={`Delete notification: ${item.title}`}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
