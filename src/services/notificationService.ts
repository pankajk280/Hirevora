import type { AppNotification, NotificationType } from '../types';

/**
 * Notification service adapter prepared for ASP.NET Core Web API / SignalR:
 * GET /api/notifications
 * PATCH /api/notifications/{id}/read
 * POST /api/notifications/read-all
 * DELETE /api/notifications/{id}
 */
export const notificationService = {
  filterByType(
    notifications: AppNotification[],
    filter: 'all' | 'unread' | NotificationType
  ): AppNotification[] {
    if (filter === 'all') return notifications;
    if (filter === 'unread') return notifications.filter((n) => !n.read);
    return notifications.filter((n) => n.type === filter);
  },

  countUnread(notifications: AppNotification[]): number {
    return notifications.reduce((acc, n) => acc + (n.read ? 0 : 1), 0);
  },

  getTypeLabel(type: NotificationType): string {
    switch (type) {
      case 'job_match':
        return 'Job Match';
      case 'application_update':
        return 'Application';
      case 'interview':
        return 'Interview';
      case 'resume':
        return 'Resume';
      case 'auto_apply':
        return 'Auto Apply';
    }
  },
};
