import React, { useEffect } from 'react';
import { X, RotateCcw } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface HelpModalProps {
  open: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ open, onClose }) => {
  const resetDemoData = useAppStore((s) => s.resetDemoData);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <h2 id="help-modal-title" className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            About This JobPilot Demo
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close help modal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-sm text-slate-600 dark:text-slate-400">
          <p>
            JobPilot is a frontend-only portfolio SaaS application structured with decoupled service adapters ready for a future ASP.NET Core Web API and SQL Server backend.
          </p>
          <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
            <p className="font-medium text-slate-900 dark:text-slate-100">Important demo notes</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Match scores, resume analyses, and activity timelines are illustrative demo values.</li>
              <li>Auto Apply operates strictly in local simulation mode and never submits to external job boards.</li>
              <li>Your saved jobs, applications, uploaded resume metadata, and preferences persist in browser localStorage.</li>
              <li>Admin console access is separated from standard users; sign in using <span className="font-mono text-xs text-slate-800 dark:text-slate-200">admin@jobpilot.demo</span> on the login screen to preview it.</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={() => {
              resetDemoData();
              onClose();
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Data
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
