import { COMPANIES } from '../data/mockData';
import type { Application, ApplicationStatus, Job } from '../types';

/**
 * Application tracking service prepared for ASP.NET Core Web API:
 * GET /api/applications
 * POST /api/applications
 * PATCH /api/applications/{id}/status
 * PATCH /api/applications/{id}/notes
 */
export const applicationService = {
  createFromJob(job: Job, notes: string = '', status: ApplicationStatus = 'Applied'): Application {
    const company = COMPANIES.find((c) => c.id === job.companyId);
    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const today = new Date().toISOString().slice(0, 10);

    return {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      companyName: job.companyName,
      companyInitials: company?.initials ?? job.companyName.slice(0, 2).toUpperCase(),
      companyBg: company?.accentBg ?? 'bg-indigo-50 dark:bg-indigo-950/60',
      companyText: company?.accentText ?? 'text-indigo-700 dark:text-indigo-300',
      location: job.location,
      salaryDisplay: job.salaryDisplay,
      matchScore: job.matchScore,
      appliedDate: today,
      status,
      notes: notes || `Demo application recorded via JobPilot (${job.source}).`,
      source: job.source,
      timeline: [
        {
          id: `tl-${Date.now()}-1`,
          title: 'Application initiated',
          description: `Prepared demo submission for ${job.title} at ${job.companyName}.`,
          timestamp: `${today} · ${nowLabel}`,
          isDemo: true,
        },
        {
          id: `tl-${Date.now()}-2`,
          title: `Status set to ${status}`,
          description: 'Recorded locally in demo application tracker (no external site submission).',
          timestamp: `${today} · ${nowLabel}`,
          isDemo: true,
        },
      ],
    };
  },

  appendTimelineEvent(app: Application, newStatus: ApplicationStatus): Application {
    const today = new Date().toISOString().slice(0, 10);
    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return {
      ...app,
      status: newStatus,
      timeline: [
        ...app.timeline,
        {
          id: `tl-${Date.now()}`,
          title: `Status updated to ${newStatus}`,
          description: `Moved from ${app.status} to ${newStatus}.`,
          timestamp: `${today} · ${nowLabel}`,
          isDemo: true,
        },
      ],
    };
  },
};
