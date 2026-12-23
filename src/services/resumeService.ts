import type { ResumeDocument } from '../types';

/**
 * Resume service adapter prepared for ASP.NET Core multipart upload endpoints:
 * GET /api/resumes
 * POST /api/resumes/upload
 * PUT /api/resumes/{id}/primary
 * DELETE /api/resumes/{id}
 * POST /api/resumes/{id}/analyze
 */
export const resumeService = {
  buildMockUploadedResume(
    file: File,
    fileType: 'PDF' | 'DOCX',
    targetRole: string
  ): ResumeDocument {
    const today = new Date().toISOString().slice(0, 10);
    const lowerName = file.name.toLowerCase();
    const isFrontend = lowerName.includes('front') || lowerName.includes('react');

    return {
      id: `res-${Date.now()}`,
      fileName: file.name,
      fileType,
      fileSizeBytes: file.size || 142000,
      uploadedAt: today,
      isPrimary: false,
      targetRole: targetRole.trim() || 'Full-Stack Software Engineer',
      previewExcerpt: `Uploaded locally: ${file.name}\n\nNote: This frontend demonstration simulates resume parsing in the browser without uploading your document to an external server or backend storage.\n\nDetected target focus: ${targetRole || 'Full-Stack Software Engineer'}.`,
      analysis: {
        overallScore: isFrontend ? 86 : 84,
        atsReadabilityScore: fileType === 'PDF' ? 92 : 87,
        skillsDetected: isFrontend
          ? ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Git']
          : ['C#', 'ASP.NET Core', 'SQL Server', 'React', 'REST APIs'],
        missingSkills: ['Docker', 'Azure', 'CI/CD', 'Automated E2E Testing'],
        experienceSummary:
          'Simulated summary generated locally for demonstration. Connect the ASP.NET Core + AI parsing endpoint to inspect real document contents.',
        educationSummary: 'Parsed placeholder — ready for backend document extractor integration.',
        suggestions: [
          'Quantify measurable outcomes (latency reductions, conversion gains, or uptime targets).',
          'Align exact skill phrases with the target job description before applying.',
          'Prefer a clean single-column PDF export for consistent ATS parsing.',
        ],
        atsFeedback: [
          `${fileType} file extension verified locally.`,
          'No backend upload performed — file stays inside browser memory/session only.',
        ],
        analyzedAt: `${today} · Demo simulation`,
      },
    };
  },

  triggerSimulatedDownload(resume: ResumeDocument): void {
    const content = `JobPilot Resume Export (Demo Summary)\nFile: ${resume.fileName}\nTarget Role: ${resume.targetRole}\nUploaded: ${resume.uploadedAt}\n\n${resume.previewExcerpt}\n`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${resume.fileName.replace(/\.(pdf|docx)$/i, '')}_summary.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  },
};
