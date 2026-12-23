import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  COMPANIES,
  INITIAL_ADMIN_LOGS,
  INITIAL_APPLICATIONS,
  INITIAL_AUTO_APPLY_LOGS,
  INITIAL_AUTO_APPLY_RULES,
  INITIAL_AUTO_APPLY_STATS,
  INITIAL_JOB_SOURCES,
  INITIAL_JOBS,
  INITIAL_NOTIFICATIONS,
  INITIAL_RESUMES,
  INITIAL_SAVED_JOB_IDS,
} from '../data/mockData';
import { applicationService } from '../services/applicationService';
import { authService, type LoginPayload, type RegisterPayload } from '../services/authService';
import { autoApplyService } from '../services/autoApplyService';
import { resumeService } from '../services/resumeService';
import type {
  AdminActivityLog,
  Application,
  ApplicationStatus,
  AppNotification,
  AutoApplyLogEntry,
  AutoApplyRules,
  AutoApplyStats,
  Company,
  Job,
  JobSource,
  ResumeDocument,
  User,
} from '../types';

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: 'info' | 'success' | 'warning' | 'error';
}

interface AppState {
  theme: 'light' | 'dark';
  sidebarCollapsed: boolean;
  isAuthenticated: boolean;
  authToken: string | null;
  user: User | null;

  jobs: Job[];
  companies: Company[];
  savedJobIds: string[];
  applications: Application[];
  resumes: ResumeDocument[];
  autoApplyRules: AutoApplyRules;
  autoApplyStats: AutoApplyStats;
  autoApplyLogs: AutoApplyLogEntry[];
  notifications: AppNotification[];
  jobSources: JobSource[];
  adminLogs: AdminActivityLog[];
  toasts: ToastItem[];

  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;

  login: (payload: LoginPayload) => Promise<User>;
  register: (payload: RegisterPayload) => Promise<User>;
  logout: () => void;
  updateUserProfile: (updates: Partial<User>) => void;

  toggleSaveJob: (jobId: string) => void;
  applyToJob: (jobId: string, notes?: string) => Application | null;
  updateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
  updateApplicationNotes: (appId: string, notes: string) => void;
  deleteApplication: (appId: string) => void;

  uploadResume: (file: File, fileType: 'PDF' | 'DOCX', targetRole: string) => ResumeDocument;
  setPrimaryResume: (resumeId: string) => void;
  deleteResume: (resumeId: string) => void;

  updateAutoApplyRules: (updates: Partial<AutoApplyRules>) => void;
  runAutoApplySimulation: () => void;
  pauseAutoApply: () => void;
  stopAutoApply: () => void;

  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  deleteNotification: (id: string) => void;

  verifyJobListing: (jobId: string, nextStatus: Job['status']) => void;
  toggleJobSource: (sourceId: string) => void;
  toggleCompanyVerified: (companyId: string) => void;
  addCompanyListing: (company: Omit<Company, 'id'>) => void;

  pushToast: (toast: Omit<ToastItem, 'id'>) => void;
  dismissToast: (id: string) => void;
  resetDemoData: () => void;
}

export function applyThemeToDocument(theme: 'light' | 'dark') {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      sidebarCollapsed: false,
      isAuthenticated: false,
      authToken: null,
      user: null,

      jobs: INITIAL_JOBS,
      companies: COMPANIES,
      savedJobIds: INITIAL_SAVED_JOB_IDS,
      applications: INITIAL_APPLICATIONS,
      resumes: INITIAL_RESUMES,
      autoApplyRules: INITIAL_AUTO_APPLY_RULES,
      autoApplyStats: INITIAL_AUTO_APPLY_STATS,
      autoApplyLogs: INITIAL_AUTO_APPLY_LOGS,
      notifications: INITIAL_NOTIFICATIONS,
      jobSources: INITIAL_JOB_SOURCES,
      adminLogs: INITIAL_ADMIN_LOGS,
      toasts: [],

      setTheme: (theme) => {
        applyThemeToDocument(theme);
        set({ theme });
      },

      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light';
        applyThemeToDocument(next);
        set({ theme: next });
      },

      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

      login: async (payload) => {
        const { user, token } = await authService.login(payload);
        set({ isAuthenticated: true, authToken: token, user });
        get().pushToast({
          title: `Welcome back, ${user.fullName.split(' ')[0]}`,
          description: user.role === 'admin' ? 'Signed in to Admin Demo Console.' : 'Signed in to JobPilot demo workspace.',
          variant: 'success',
        });
        return user;
      },

      register: async (payload) => {
        const { user, token } = await authService.register(payload);
        set({ isAuthenticated: true, authToken: token, user });
        get().pushToast({
          title: 'Account created',
          description: 'Your demo profile is ready to personalize.',
          variant: 'success',
        });
        return user;
      },

      logout: () => {
        set({ isAuthenticated: false, authToken: null, user: null });
        get().pushToast({ title: 'Signed out', variant: 'info' });
      },

      updateUserProfile: (updates) => {
        const current = get().user;
        if (!current) return;
        set({
          user: {
            ...current,
            ...updates,
            preferences: updates.preferences
              ? { ...current.preferences, ...updates.preferences }
              : current.preferences,
            notificationSettings: updates.notificationSettings
              ? { ...current.notificationSettings, ...updates.notificationSettings }
              : current.notificationSettings,
          },
        });
        get().pushToast({ title: 'Settings saved', description: 'Changes stored in your local session.', variant: 'success' });
      },

      toggleSaveJob: (jobId) => {
        const { savedJobIds, jobs } = get();
        const exists = savedJobIds.includes(jobId);
        const job = jobs.find((j) => j.id === jobId);
        set({
          savedJobIds: exists
            ? savedJobIds.filter((id) => id !== jobId)
            : [jobId, ...savedJobIds],
        });
        get().pushToast({
          title: exists ? 'Removed from saved jobs' : 'Job saved',
          description: job ? `${job.title} · ${job.companyName}` : undefined,
          variant: exists ? 'info' : 'success',
        });
      },

      applyToJob: (jobId, notes) => {
        const { jobs, applications, notifications } = get();
        const job = jobs.find((j) => j.id === jobId);
        if (!job) return null;

        const existing = applications.find((a) => a.jobId === jobId);
        if (existing) {
          get().pushToast({
            title: 'Already tracked',
            description: `An application record for ${job.title} already exists (${existing.status}).`,
            variant: 'warning',
          });
          return existing;
        }

        const created = applicationService.createFromJob(job, notes, 'Applied');
        const newNotification: AppNotification = {
          id: `ntf-${Date.now()}`,
          type: 'application_update',
          title: `Demo application logged: ${job.title}`,
          message: `Recorded in My Applications for ${job.companyName}. No external submission was sent.`,
          createdAt: 'Just now',
          read: false,
          actionUrl: '/applications',
        };

        set({
          applications: [created, ...applications],
          notifications: [newNotification, ...notifications],
        });

        get().pushToast({
          title: 'Application logged (Demo)',
          description: `${job.title} at ${job.companyName} added to My Applications.`,
          variant: 'success',
        });
        return created;
      },

      updateApplicationStatus: (appId, status) => {
        set((state) => ({
          applications: state.applications.map((app) =>
            app.id === appId && app.status !== status
              ? applicationService.appendTimelineEvent(app, status)
              : app
          ),
        }));
        get().pushToast({ title: `Status updated to ${status}`, variant: 'info' });
      },

      updateApplicationNotes: (appId, notes) => {
        set((state) => ({
          applications: state.applications.map((app) =>
            app.id === appId ? { ...app, notes } : app
          ),
        }));
        get().pushToast({ title: 'Notes saved', variant: 'success' });
      },

      deleteApplication: (appId) => {
        set((state) => ({
          applications: state.applications.filter((app) => app.id !== appId),
        }));
        get().pushToast({ title: 'Application removed', variant: 'info' });
      },

      uploadResume: (file, fileType, targetRole) => {
        const doc = resumeService.buildMockUploadedResume(file, fileType, targetRole);
        const existing = get().resumes;
        const shouldBePrimary = existing.length === 0;
        const finalDoc = { ...doc, isPrimary: shouldBePrimary };
        set({
          resumes: [finalDoc, ...existing],
        });
        get().pushToast({
          title: 'Resume added (Demo)',
          description: `${file.name} analyzed locally in browser memory.`,
          variant: 'success',
        });
        return finalDoc;
      },

      setPrimaryResume: (resumeId) => {
        set((state) => ({
          resumes: state.resumes.map((r) => ({ ...r, isPrimary: r.id === resumeId })),
        }));
        get().pushToast({ title: 'Primary resume updated', variant: 'success' });
      },

      deleteResume: (resumeId) => {
        const remaining = get().resumes.filter((r) => r.id !== resumeId);
        if (remaining.length > 0 && !remaining.some((r) => r.isPrimary)) {
          remaining[0] = { ...remaining[0], isPrimary: true };
        }
        set({ resumes: remaining });
        get().pushToast({ title: 'Resume deleted', variant: 'info' });
      },

      updateAutoApplyRules: (updates) => {
        set((state) => ({
          autoApplyRules: { ...state.autoApplyRules, ...updates },
        }));
        get().pushToast({ title: 'Automation rules updated', variant: 'success' });
      },

      runAutoApplySimulation: () => {
        const { jobs, autoApplyRules, applications, autoApplyStats, autoApplyLogs, notifications } = get();
        if (!autoApplyRules.enabled) {
          get().pushToast({
            title: 'Automation disabled',
            description: 'Enable Auto Apply simulation first to run a scan.',
            variant: 'warning',
          });
          return;
        }
        const appliedSet = new Set(applications.map((a) => a.jobId));
        const { nextStats, newLogs } = autoApplyService.evaluateSimulationScan(
          jobs,
          autoApplyRules,
          appliedSet,
          autoApplyStats
        );
        const notif: AppNotification = {
          id: `ntf-${Date.now()}`,
          type: 'auto_apply',
          title: 'Auto Apply simulation run completed',
          message: `Scanned active listings and recorded ${newLogs.length} simulation events (demo mode only).`,
          createdAt: 'Just now',
          read: false,
          actionUrl: '/auto-apply',
        };
        set({
          autoApplyRules: { ...autoApplyRules, isPaused: false },
          autoApplyStats: nextStats,
          autoApplyLogs: [...newLogs, ...autoApplyLogs].slice(0, 30),
          notifications: [notif, ...notifications],
        });
        get().pushToast({
          title: 'Simulation scan finished',
          description: `${newLogs.length} demo events logged. No external sites were contacted.`,
          variant: 'success',
        });
      },

      pauseAutoApply: () => {
        set((state) => ({
          autoApplyRules: { ...state.autoApplyRules, isPaused: !state.autoApplyRules.isPaused },
        }));
        const isPaused = get().autoApplyRules.isPaused;
        get().pushToast({
          title: isPaused ? 'Automation paused' : 'Automation resumed',
          variant: 'info',
        });
      },

      stopAutoApply: () => {
        set((state) => ({
          autoApplyRules: { ...state.autoApplyRules, enabled: false, isPaused: false },
        }));
        get().pushToast({
          title: 'Automation stopped',
          description: 'Auto Apply simulation is now disabled.',
          variant: 'warning',
        });
      },

      markNotificationRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        }));
      },

      markAllNotificationsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        }));
        get().pushToast({ title: 'All notifications marked as read', variant: 'info' });
      },

      deleteNotification: (id) => {
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        }));
      },

      verifyJobListing: (jobId, nextStatus) => {
        const target = get().jobs.find((j) => j.id === jobId);
        if (!target) return;
        const stamp = `${new Date().toISOString().slice(0, 10)} · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        const log: AdminActivityLog = {
          id: `log-${Date.now()}`,
          actor: get().user?.fullName ?? 'Admin',
          action: nextStatus === 'Active' ? 'Approved job listing' : `Set listing status to ${nextStatus}`,
          target: `${target.companyName} — ${target.title}`,
          timestamp: stamp,
          category: 'Verification',
        };
        set((state) => ({
          jobs: state.jobs.map((j) => (j.id === jobId ? { ...j, status: nextStatus } : j)),
          adminLogs: [log, ...state.adminLogs],
        }));
        get().pushToast({ title: `Listing marked ${nextStatus}`, variant: 'success' });
      },

      toggleJobSource: (sourceId) => {
        const source = get().jobSources.find((s) => s.id === sourceId);
        if (!source) return;
        const stamp = `${new Date().toISOString().slice(0, 10)} · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        const log: AdminActivityLog = {
          id: `log-${Date.now()}`,
          actor: get().user?.fullName ?? 'Admin',
          action: source.enabled ? 'Disabled job source' : 'Enabled job source',
          target: source.name,
          timestamp: stamp,
          category: 'Source',
        };
        set((state) => ({
          jobSources: state.jobSources.map((s) =>
            s.id === sourceId ? { ...s, enabled: !s.enabled } : s
          ),
          adminLogs: [log, ...state.adminLogs],
        }));
        get().pushToast({ title: `${source.name} ${source.enabled ? 'disabled' : 'enabled'}`, variant: 'info' });
      },

      toggleCompanyVerified: (companyId) => {
        const cmp = get().companies.find((c) => c.id === companyId);
        if (!cmp) return;
        const stamp = `${new Date().toISOString().slice(0, 10)} · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        const log: AdminActivityLog = {
          id: `log-${Date.now()}`,
          actor: get().user?.fullName ?? 'Admin',
          action: cmp.verified ? 'Removed verification' : 'Verified company',
          target: cmp.name,
          timestamp: stamp,
          category: 'Company',
        };
        set((state) => ({
          companies: state.companies.map((c) =>
            c.id === companyId ? { ...c, verified: !c.verified } : c
          ),
          adminLogs: [log, ...state.adminLogs],
        }));
        get().pushToast({ title: `${cmp.name} updated`, variant: 'success' });
      },

      addCompanyListing: (company) => {
        const created: Company = { ...company, id: `cmp-${Date.now()}` };
        const stamp = `${new Date().toISOString().slice(0, 10)} · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        set((state) => ({
          companies: [created, ...state.companies],
          adminLogs: [
            {
              id: `log-${Date.now()}`,
              actor: state.user?.fullName ?? 'Admin',
              action: 'Added company profile',
              target: created.name,
              timestamp: stamp,
              category: 'Company',
            },
            ...state.adminLogs,
          ],
        }));
        get().pushToast({ title: 'Company added', description: created.name, variant: 'success' });
      },

      pushToast: (toast) => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        set((state) => ({ toasts: [...state.toasts.slice(-3), { ...toast, id }] }));
        setTimeout(() => {
          get().dismissToast(id);
        }, 3800);
      },

      dismissToast: (id) => {
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
      },

      resetDemoData: () => {
        set({
          jobs: INITIAL_JOBS,
          companies: COMPANIES,
          savedJobIds: INITIAL_SAVED_JOB_IDS,
          applications: INITIAL_APPLICATIONS,
          resumes: INITIAL_RESUMES,
          autoApplyRules: INITIAL_AUTO_APPLY_RULES,
          autoApplyStats: INITIAL_AUTO_APPLY_STATS,
          autoApplyLogs: INITIAL_AUTO_APPLY_LOGS,
          notifications: INITIAL_NOTIFICATIONS,
          jobSources: INITIAL_JOB_SOURCES,
          adminLogs: INITIAL_ADMIN_LOGS,
        });
        get().pushToast({ title: 'Demo data reset', variant: 'info' });
      },
    }),
    {
      name: 'jobpilot-demo-store-v1',
      partialize: (state) => ({
        theme: state.theme,
        sidebarCollapsed: state.sidebarCollapsed,
        isAuthenticated: state.isAuthenticated,
        authToken: state.authToken,
        user: state.user,
        jobs: state.jobs,
        companies: state.companies,
        savedJobIds: state.savedJobIds,
        applications: state.applications,
        resumes: state.resumes,
        autoApplyRules: state.autoApplyRules,
        autoApplyStats: state.autoApplyStats,
        autoApplyLogs: state.autoApplyLogs,
        notifications: state.notifications,
        jobSources: state.jobSources,
        adminLogs: state.adminLogs,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyThemeToDocument(state.theme);
        }
      },
    }
  )
);
