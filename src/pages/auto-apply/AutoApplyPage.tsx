import React, { useState } from 'react';
import { Play, Pause, Square, RotateCw } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { EmploymentType, ExperienceLevel, WorkMode } from '../../types';

export const AutoApplyPage: React.FC = () => {
  const rules = useAppStore((s) => s.autoApplyRules);
  const stats = useAppStore((s) => s.autoApplyStats);
  const logs = useAppStore((s) => s.autoApplyLogs);
  const updateRules = useAppStore((s) => s.updateAutoApplyRules);
  const runScan = useAppStore((s) => s.runAutoApplySimulation);
  const pauseAutoApply = useAppStore((s) => s.pauseAutoApply);
  const stopAutoApply = useAppStore((s) => s.stopAutoApply);

  const [titlesInput, setTitlesInput] = useState(rules.preferredTitles.join(', '));
  const [locationsInput, setLocationsInput] = useState(rules.preferredLocations.join(', '));
  const [skillsInput, setSkillsInput] = useState(rules.requiredSkills.join(', '));
  const [excludedCompaniesInput, setExcludedCompaniesInput] = useState(rules.excludedCompanies.join(', '));
  const [excludedKeywordsInput, setExcludedKeywordsInput] = useState(rules.excludedKeywords.join(', '));

  const parseList = (str: string) =>
    str
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

  const handleSaveTextFields = (e: React.FormEvent) => {
    e.preventDefault();
    updateRules({
      preferredTitles: parseList(titlesInput),
      preferredLocations: parseList(locationsInput),
      requiredSkills: parseList(skillsInput),
      excludedCompanies: parseList(excludedCompaniesInput),
      excludedKeywords: parseList(excludedKeywordsInput),
    });
  };

  const toggleWorkMode = (mode: WorkMode) => {
    const exists = rules.workModes.includes(mode);
    const next = exists
      ? rules.workModes.filter((m) => m !== mode)
      : [...rules.workModes, mode];
    updateRules({ workModes: next.length > 0 ? next : ['Remote'] });
  };

  const statusLabel = !rules.enabled
    ? 'Stopped'
    : rules.isPaused
    ? 'Paused'
    : 'Ready (Simulation Mode)';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Auto Apply
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Simulation &amp; demo mode only. No applications are ever submitted to external websites without real backend integration and confirmation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={runScan}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-700 whitespace-nowrap"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            Run Simulation Scan
          </button>
          <button
            type="button"
            disabled={!rules.enabled}
            onClick={pauseAutoApply}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {rules.isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {rules.isPaused ? 'Resume Automation' : 'Pause Automation'}
          </button>
          <button
            type="button"
            disabled={!rules.enabled}
            onClick={stopAutoApply}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3.5 py-2 text-xs font-medium text-red-700 hover:bg-red-50 disabled:opacity-40 whitespace-nowrap dark:border-red-900/50 dark:bg-slate-900 dark:text-red-400 dark:hover:bg-red-950/30"
          >
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
            Stop Automation
          </button>
        </div>
      </div>

      {/* Clear Demo Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 px-5 py-3.5 text-sm dark:border-indigo-900/60 dark:bg-indigo-950/30">
        <div>
          <p className="font-medium text-indigo-950 dark:text-indigo-200">
            Simulation status: <span className="font-mono text-xs">{statusLabel}</span>
          </p>
          <p className="text-xs text-indigo-800/80 dark:text-indigo-300/80">
            Toggle automation preferences below to preview how your rules filter listings in demo mode.
          </p>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-indigo-950 dark:text-indigo-200">
          <input
            type="checkbox"
            checked={rules.enabled}
            onChange={(e) => updateRules({ enabled: e.target.checked, isPaused: false })}
            className="h-4 w-4 rounded border-indigo-400 text-indigo-600 focus:ring-indigo-500"
          />
          Enable Auto Apply (Demo)
        </label>
      </div>

      {/* Activity Stats */}
      <section aria-label="Auto Apply activity metrics" className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {[
          { label: 'Jobs Scanned', value: stats.jobsScanned },
          { label: 'Jobs Matched', value: stats.jobsMatched },
          { label: 'Applications Attempted', value: stats.applicationsAttempted },
          { label: 'Completed (Simulated)', value: stats.applicationsCompleted },
          { label: 'Requiring Review', value: stats.applicationsRequiringReview },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-slate-950 dark:text-white">
              {item.value}
            </p>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Settings Form */}
        <form
          onSubmit={handleSaveTextFields}
          className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
            Auto Apply Settings
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="aa-titles" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Preferred job titles (comma separated)
              </label>
              <input
                id="aa-titles"
                type="text"
                value={titlesInput}
                onChange={(e) => setTitlesInput(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="aa-locations" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Preferred locations
              </label>
              <input
                id="aa-locations"
                type="text"
                value={locationsInput}
                onChange={(e) => setLocationsInput(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="aa-min-salary" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Minimum salary (LPA)
              </label>
              <input
                id="aa-min-salary"
                type="number"
                min={0}
                value={rules.minSalaryLpa}
                onChange={(e) => updateRules({ minSalaryLpa: Number(e.target.value) })}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="aa-daily-limit" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Daily application limit
              </label>
              <input
                id="aa-daily-limit"
                type="number"
                min={1}
                max={25}
                value={rules.dailyLimit}
                onChange={(e) => updateRules({ dailyLimit: Math.max(1, Number(e.target.value)) })}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="aa-exp" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Experience level
              </label>
              <select
                id="aa-exp"
                value={rules.experienceLevel}
                onChange={(e) => updateRules({ experienceLevel: e.target.value as ExperienceLevel })}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="Entry (0–2 yrs)">Entry (0–2 yrs)</option>
                <option value="Mid (2–4 yrs)">Mid (2–4 yrs)</option>
                <option value="Senior (4–7 yrs)">Senior (4–7 yrs)</option>
                <option value="Lead (7+ yrs)">Lead (7+ yrs)</option>
              </select>
            </div>

            <div>
              <label htmlFor="aa-type" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Preferred employment type
              </label>
              <select
                id="aa-type"
                value={rules.preferredEmploymentType}
                onChange={(e) => updateRules({ preferredEmploymentType: e.target.value as EmploymentType })}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="Full-time">Full-time</option>
                <option value="Contract">Contract</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Work mode preference</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(['Remote', 'Hybrid', 'On-site'] as WorkMode[]).map((mode) => {
                const active = rules.workModes.includes(mode);
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => toggleWorkMode(mode)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="aa-match-range" className="font-medium text-slate-600 dark:text-slate-400">
                Minimum AI match percentage (demo threshold)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-400">
                {rules.minMatchPercentage}%
              </span>
            </div>
            <input
              id="aa-match-range"
              type="range"
              min={50}
              max={95}
              step={1}
              value={rules.minMatchPercentage}
              onChange={(e) => updateRules({ minMatchPercentage: Number(e.target.value) })}
              className="mt-2 w-full accent-indigo-600"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="aa-skills" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Required skills
              </label>
              <input
                id="aa-skills"
                type="text"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="aa-excluded-co" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Exclude companies
              </label>
              <input
                id="aa-excluded-co"
                type="text"
                value={excludedCompaniesInput}
                onChange={(e) => setExcludedCompaniesInput(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <label htmlFor="aa-excluded-kw" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Exclude keywords
            </label>
            <input
              id="aa-excluded-kw"
              type="text"
              value={excludedKeywordsInput}
              onChange={(e) => setExcludedKeywordsInput(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
            >
              Save Settings
            </button>
          </div>
        </form>

        {/* Automation Rules Checklist */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
            Automation Rules
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Safeguards applied during each simulation scan.
          </p>

          <div className="mt-5 divide-y divide-slate-100 dark:divide-slate-800">
            {[
              {
                key: 'onlyAboveMatchScore' as const,
                title: 'Only apply above match score',
                desc: `Skip roles scoring below ${rules.minMatchPercentage}%.`,
              },
              {
                key: 'avoidDuplicates' as const,
                title: 'Avoid duplicate applications',
                desc: 'Skip jobs already recorded in My Applications.',
              },
              {
                key: 'requireResumeCompatibility' as const,
                title: 'Require resume compatibility',
                desc: 'Hold listings missing core skills for review.',
              },
              {
                key: 'requireUserApproval' as const,
                title: 'Require user approval before submission',
                desc: 'Queue matched jobs for explicit manual review.',
              },
            ].map((rule) => (
              <label key={rule.key} className="flex cursor-pointer items-start justify-between gap-4 py-3.5">
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{rule.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{rule.desc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={rules[rule.key]}
                  onChange={(e) => updateRules({ [rule.key]: e.target.checked })}
                  className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
              </label>
            ))}
          </div>
        </section>
      </div>

      {/* Activity Log */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
            Simulation Activity Log
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Recent demo evaluations (no external submissions performed)
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-400">
                <th className="px-6 py-3">Role &amp; Company</th>
                <th className="px-6 py-3">Match</th>
                <th className="px-6 py-3">Outcome</th>
                <th className="px-6 py-3">Rule Note</th>
                <th className="px-6 py-3 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {logs.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <td className="px-6 py-3">
                    <p className="font-medium text-slate-900 dark:text-slate-100">{entry.jobTitle}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{entry.companyName}</p>
                  </td>
                  <td className="px-6 py-3 font-mono text-xs font-medium tabular-nums text-indigo-700 dark:text-indigo-400">
                    {entry.matchScore}%
                  </td>
                  <td className="px-6 py-3 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {entry.outcome}
                  </td>
                  <td className="px-6 py-3 text-xs text-slate-600 dark:text-slate-400">
                    {entry.reason}
                  </td>
                  <td className="px-6 py-3 text-right font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {entry.timestamp}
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
