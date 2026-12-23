import React, { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { EmploymentType, WorkMode } from '../../types';

type SettingsTab = 'profile' | 'preferences' | 'account' | 'appearance';

export const SettingsPage: React.FC = () => {
  const user = useAppStore((s) => s.user);
  const updateProfile = useAppStore((s) => s.updateUserProfile);
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);
  const pushToast = useAppStore((s) => s.pushToast);

  const [tab, setTab] = useState<SettingsTab>('profile');

  // Profile fields
  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [location, setLocation] = useState(user?.location ?? '');
  const [headline, setHeadline] = useState(user?.headline ?? '');
  const [yearsExperience, setYearsExperience] = useState(user?.yearsExperience ?? 0);
  const [skillsText, setSkillsText] = useState(user?.skills.join(', ') ?? '');
  const [bio, setBio] = useState(user?.bio ?? '');

  // Preferences fields
  const [rolesText, setRolesText] = useState(user?.preferences.preferredRoles.join(', ') ?? '');
  const [locationsText, setLocationsText] = useState(user?.preferences.preferredLocations.join(', ') ?? '');
  const [minSalary, setMinSalary] = useState(user?.preferences.minSalaryLpa ?? 12);
  const [workModes, setWorkModes] = useState<WorkMode[]>(user?.preferences.workModes ?? ['Hybrid']);
  const [employmentTypes, setEmploymentTypes] = useState<EmploymentType[]>(
    user?.preferences.employmentTypes ?? ['Full-time']
  );

  // Password form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwError, setPwError] = useState('');

  if (!user) return null;

  const splitList = (raw: string) =>
    raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      location: location.trim(),
      headline: headline.trim(),
      yearsExperience: Number(yearsExperience),
      skills: splitList(skillsText),
      bio: bio.trim(),
    });
  };

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      preferences: {
        preferredRoles: splitList(rolesText),
        preferredLocations: splitList(locationsText),
        minSalaryLpa: Number(minSalary),
        workModes,
        employmentTypes,
      },
    });
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPwError('');
    if (!currentPassword) {
      setPwError('Enter your current password.');
      return;
    }
    if (newPassword.length < 8) {
      setPwError('New password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError('Passwords do not match.');
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    pushToast({
      title: 'Password updated (demo)',
      description: 'Simulated password change saved for this session.',
      variant: 'success',
    });
  };

  const toggleWorkMode = (m: WorkMode) => {
    setWorkModes((prev) =>
      prev.includes(m) ? (prev.length > 1 ? prev.filter((x) => x !== m) : prev) : [...prev, m]
    );
  };

  const toggleEmploymentType = (t: EmploymentType) => {
    setEmploymentTypes((prev) =>
      prev.includes(t) ? (prev.length > 1 ? prev.filter((x) => x !== t) : prev) : [...prev, t]
    );
  };

  const tabs: Array<{ id: SettingsTab; label: string }> = [
    { id: 'profile', label: 'Profile' },
    { id: 'preferences', label: 'Job Preferences' },
    { id: 'account', label: 'Account Settings' },
    { id: 'appearance', label: 'Appearance' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Manage your profile, matching preferences, notifications, and workspace theme.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800" role="tablist" aria-label="Settings sections">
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

      {tab === 'profile' && (
        <form onSubmit={handleSaveProfile} className="max-w-3xl space-y-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">Profile Information</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="set-name" className="block text-xs font-medium text-slate-600 dark:text-slate-400">Full name</label>
              <input id="set-name" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </div>
            <div>
              <label htmlFor="set-email" className="block text-xs font-medium text-slate-600 dark:text-slate-400">Email</label>
              <input id="set-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </div>
            <div>
              <label htmlFor="set-phone" className="block text-xs font-medium text-slate-600 dark:text-slate-400">Phone</label>
              <input id="set-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </div>
            <div>
              <label htmlFor="set-location" className="block text-xs font-medium text-slate-600 dark:text-slate-400">Location</label>
              <input id="set-location" type="text" value={location} onChange={(e) => setLocation(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </div>
            <div>
              <label htmlFor="set-headline" className="block text-xs font-medium text-slate-600 dark:text-slate-400">Professional headline</label>
              <input id="set-headline" type="text" value={headline} onChange={(e) => setHeadline(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </div>
            <div>
              <label htmlFor="set-exp" className="block text-xs font-medium text-slate-600 dark:text-slate-400">Years of experience</label>
              <input id="set-exp" type="number" min={0} max={40} value={yearsExperience} onChange={(e) => setYearsExperience(Number(e.target.value))} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </div>
          </div>

          <div>
            <label htmlFor="set-skills" className="block text-xs font-medium text-slate-600 dark:text-slate-400">Skills (comma separated — powers job skill compatibility)</label>
            <input id="set-skills" type="text" value={skillsText} onChange={(e) => setSkillsText(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
          </div>

          <div>
            <label htmlFor="set-bio" className="block text-xs font-medium text-slate-600 dark:text-slate-400">Professional summary</label>
            <textarea id="set-bio" rows={3} value={bio} onChange={(e) => setBio(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
          </div>

          <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
            Save Profile
          </button>
        </form>
      )}

      {tab === 'preferences' && (
        <form onSubmit={handleSavePreferences} className="max-w-3xl space-y-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">Job Preferences</h2>

          <div>
            <label htmlFor="pref-roles" className="block text-xs font-medium text-slate-600 dark:text-slate-400">Preferred roles (comma separated)</label>
            <input id="pref-roles" type="text" value={rolesText} onChange={(e) => setRolesText(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pref-locs" className="block text-xs font-medium text-slate-600 dark:text-slate-400">Preferred locations</label>
              <input id="pref-locs" type="text" value={locationsText} onChange={(e) => setLocationsText(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </div>
            <div>
              <label htmlFor="pref-salary" className="block text-xs font-medium text-slate-600 dark:text-slate-400">Salary expectation (min LPA)</label>
              <input id="pref-salary" type="number" min={0} value={minSalary} onChange={(e) => setMinSalary(Number(e.target.value))} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Work mode</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(['Remote', 'Hybrid', 'On-site'] as WorkMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => toggleWorkMode(m)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    workModes.includes(m)
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Employment type</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(['Full-time', 'Contract', 'Part-time', 'Internship'] as EmploymentType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleEmploymentType(t)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    employmentTypes.includes(t)
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
            Save Preferences
          </button>
        </form>
      )}

      {tab === 'account' && (
        <div className="max-w-3xl space-y-6">
          <form onSubmit={handlePasswordChange} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">Change Password</h2>
            {pwError && (
              <p role="alert" className="text-xs text-red-600 dark:text-red-400">{pwError}</p>
            )}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="pw-curr" className="block text-xs font-medium text-slate-600 dark:text-slate-400">Current password</label>
                <input id="pw-curr" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
              </div>
              <div>
                <label htmlFor="pw-new" className="block text-xs font-medium text-slate-600 dark:text-slate-400">New password</label>
                <input id="pw-new" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
              </div>
              <div>
                <label htmlFor="pw-confirm" className="block text-xs font-medium text-slate-600 dark:text-slate-400">Confirm password</label>
                <input id="pw-confirm" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
              </div>
            </div>
            <button type="submit" className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
              Update Password (Demo)
            </button>
          </form>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
              Email, Notification &amp; Privacy Preferences
            </h2>
            <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {[
                { key: 'emailJobAlerts' as const, label: 'Email job alerts', desc: 'Daily digest of high-fit job openings.' },
                { key: 'emailApplicationUpdates' as const, label: 'Application status emails', desc: 'Updates when statuses move in your tracker.' },
                { key: 'emailWeeklyDigest' as const, label: 'Weekly search summary', desc: 'Weekly recap of saved roles and interviews.' },
                { key: 'inAppInterviewReminders' as const, label: 'Interview reminders', desc: 'In-app reminders before scheduled rounds.' },
                { key: 'inAppAutoApplyUpdates' as const, label: 'Auto Apply simulation logs', desc: 'Notify when simulation scans complete.' },
                { key: 'profileDiscoverable' as const, label: 'Recruiter visibility (privacy)', desc: 'Allow verified employers to view profile summary once connected.' },
              ].map((item) => (
                <label key={item.key} className="flex cursor-pointer items-start justify-between gap-4 py-3.5">
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={user.notificationSettings[item.key]}
                    onChange={(e) =>
                      updateProfile({
                        notificationSettings: {
                          ...user.notificationSettings,
                          [item.key]: e.target.checked,
                        },
                      })
                    }
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                </label>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === 'appearance' && (
        <section className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
            Workspace Theme
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Light theme is the default. Choose dark mode for low-glare reading.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
                theme === 'light'
                  ? 'border-indigo-600 bg-indigo-50/50 text-slate-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
              }`}
            >
              <Sun className="h-5 w-5 text-indigo-600" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold">Light Theme</p>
                <p className="text-xs text-slate-500">Crisp white surfaces &amp; deep navy text</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
                theme === 'dark'
                  ? 'border-indigo-500 bg-indigo-950/50 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
              }`}
            >
              <Moon className="h-5 w-5 text-indigo-400" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold">Dark Theme</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Deep slate canvas &amp; balanced contrast</p>
              </div>
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
