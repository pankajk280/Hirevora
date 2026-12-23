import React, { useRef, useState } from 'react';
import {
  Upload,
  FileText,
  Download,
  Trash2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { formatFileSize, isValidResumeFile } from '../../utils/jobUtils';
import { resumeService } from '../../services/resumeService';
import { EmptyState } from '../../components/common/EmptyState';

export const ResumeBuilderPage: React.FC = () => {
  const resumes = useAppStore((s) => s.resumes);
  const uploadResume = useAppStore((s) => s.uploadResume);
  const setPrimaryResume = useAppStore((s) => s.setPrimaryResume);
  const deleteResume = useAppStore((s) => s.deleteResume);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedId, setSelectedId] = useState<string>(resumes[0]?.id ?? '');
  const [targetRole, setTargetRole] = useState('Senior Full-Stack Engineer');
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const selectedResume = resumes.find((r) => r.id === selectedId) ?? resumes[0];

  const handleFile = (file: File) => {
    setUploadError('');
    const validation = isValidResumeFile(file.name);
    if (!validation.valid || !validation.fileType) {
      setUploadError(validation.error ?? 'Unsupported file type.');
      return;
    }
    const created = uploadResume(file, validation.fileType, targetRole);
    setSelectedId(created.id);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          Resume Builder &amp; Analysis
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Frontend demonstration using browser file selection and sample analysis. No real AI parsing or backend file storage is performed.
        </p>
      </div>

      {/* Upload Dropzone */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <label htmlFor="resume-target-role" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Target role for this version
            </label>
            <input
              id="resume-target-role"
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g. Senior .NET Developer"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Accepted formats: PDF or DOCX. Selecting a file stays entirely in your local browser session.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors ${
                dragActive
                  ? 'border-indigo-500 bg-indigo-50/60 dark:bg-indigo-950/30'
                  : 'border-slate-300 bg-slate-50/70 dark:border-slate-700 dark:bg-slate-950/40'
              }`}
            >
              <Upload className="h-6 w-6 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              <p className="mt-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                Drag and drop a PDF or DOCX resume here
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-700"
              >
                Choose File
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="sr-only"
                aria-label="Upload PDF or DOCX resume file"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                  e.target.value = '';
                }}
              />
            </div>

            {uploadError && (
              <p role="alert" className="mt-2 inline-flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {uploadError}
              </p>
            )}
          </div>
        </div>
      </section>

      {resumes.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-5 w-5" />}
          title="No resumes added yet"
          description="Select a PDF or DOCX file above to preview the local demo analysis panel."
          actionLabel="Select Resume"
          onAction={() => fileInputRef.current?.click()}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Uploaded Resumes List */}
          <section className="space-y-3 lg:col-span-5">
            <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
              Your Resumes ({resumes.length})
            </h2>
            {resumes.map((res) => {
              const isSelected = selectedResume?.id === res.id;
              return (
                <article
                  key={res.id}
                  className={`rounded-xl border p-4 transition-colors ${
                    isSelected
                      ? 'border-indigo-600 bg-white dark:border-indigo-500 dark:bg-slate-900'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(res.id)}
                    className="w-full text-left"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {res.fileName}
                      </p>
                      <span className="font-mono text-xs font-medium text-indigo-700 dark:text-indigo-400 shrink-0">
                        {res.analysis.overallScore}/100
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {res.targetRole} · {res.fileType} · {formatFileSize(res.fileSizeBytes)} · {res.uploadedAt}
                    </p>
                    {res.isPrimary && (
                      <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Primary resume
                      </p>
                    )}
                  </button>

                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                    {!res.isPrimary && (
                      <button
                        type="button"
                        onClick={() => setPrimaryResume(res.id)}
                        className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        Set primary
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => resumeService.triggerSimulatedDownload(res)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Download className="h-3 w-3" aria-hidden="true" />
                      Download Summary
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteResume(res.id)}
                      aria-label={`Delete ${res.fileName}`}
                      className="ml-auto inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Delete
                    </button>
                  </div>
                </article>
              );
            })}
          </section>

          {/* Analysis & Preview Panel */}
          {selectedResume && (
            <section className="space-y-6 lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                      Sample Resume Analysis
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {selectedResume.fileName} · {selectedResume.analysis.analyzedAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Demo score</p>
                      <p className="font-mono text-2xl font-bold tabular-nums text-indigo-700 dark:text-indigo-400">
                        {selectedResume.analysis.overallScore}%
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">ATS readability</p>
                      <p className="font-mono text-2xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                        {selectedResume.analysis.atsReadabilityScore}%
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold text-slate-800 dark:text-slate-200">Skills Detected</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-emerald-700 dark:text-emerald-400">
                      {selectedResume.analysis.skillsDetected.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-800 dark:text-slate-200">Missing Skills</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-amber-700 dark:text-amber-400">
                      {selectedResume.analysis.missingSkills.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4 border-t border-slate-100 pt-4 text-sm dark:border-slate-800">
                  <div>
                    <h3 className="text-xs font-semibold text-slate-800 dark:text-slate-200">Experience Summary</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {selectedResume.analysis.experienceSummary}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-800 dark:text-slate-200">Education</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {selectedResume.analysis.educationSummary}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-800 dark:text-slate-200">Suggestions for Improvement</h3>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-400">
                      {selectedResume.analysis.suggestions.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-800 dark:text-slate-200">ATS Readability Feedback</h3>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-400">
                      {selectedResume.analysis.atsFeedback.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                  Resume Preview Excerpt
                </h2>
                <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                  {selectedResume.previewExcerpt}
                </pre>
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
