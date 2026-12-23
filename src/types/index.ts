export type UserRole = 'user' | 'admin';

export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';

export type EmploymentType = 'Full-time' | 'Contract' | 'Part-time' | 'Internship';

export type ExperienceLevel = 'Entry (0–2 yrs)' | 'Mid (2–4 yrs)' | 'Senior (4–7 yrs)' | 'Lead (7+ yrs)';

export type ApplicationStatus =
  | 'Saved'
  | 'Applied'
  | 'Under Review'
  | 'Interview Scheduled'
  | 'Assessment'
  | 'Offered'
  | 'Rejected'
  | 'Withdrawn';

export type NotificationType =
  | 'job_match'
  | 'application_update'
  | 'interview'
  | 'resume'
  | 'auto_apply';

export interface UserPreferences {
  preferredRoles: string[];
  preferredLocations: string[];
  minSalaryLpa: number;
  workModes: WorkMode[];
  employmentTypes: EmploymentType[];
}

export interface NotificationSettings {
  emailJobAlerts: boolean;
  emailApplicationUpdates: boolean;
  emailWeeklyDigest: boolean;
  inAppMatchAlerts: boolean;
  inAppInterviewReminders: boolean;
  inAppAutoApplyUpdates: boolean;
  profileDiscoverable: boolean;
  shareAnalyticsDemo: boolean;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  headline: string;
  yearsExperience: number;
  bio: string;
  skills: string[];
  linkedInUrl: string;
  portfolioUrl: string;
  avatarUrl: string;
  role: UserRole;
  preferences: UserPreferences;
  notificationSettings: NotificationSettings;
  createdAt: string;
}

export interface Company {
  id: string;
  name: string;
  initials: string;
  accentBg: string;
  accentText: string;
  industry: string;
  size: string;
  headquarters: string;
  website: string;
  description: string;
  verified: boolean;
}

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  location: string;
  country: string;
  workMode: WorkMode;
  salaryDisplay: string;
  salaryMinLpa: number;
  salaryMaxLpa: number;
  currency: 'INR' | 'USD' | 'EUR' | 'GBP';
  experienceDisplay: string;
  experienceLevel: ExperienceLevel;
  employmentType: EmploymentType;
  postedDate: string; // ISO date
  postedLabel: string;
  matchScore: number; // Illustrative demo value (0-100)
  requiredSkills: string[];
  preferredSkills: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  source: string;
  applyUrl: string;
  status: 'Active' | 'Expired' | 'Pending Review';
  aiSummaryDemo: string;
  suggestedSkillsToLearn: string[];
  experienceCompatibility: number;
  locationCompatibility: number;
  salaryCompatibility: number;
}

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  isDemo: boolean;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  companyInitials: string;
  companyBg: string;
  companyText: string;
  location: string;
  salaryDisplay: string;
  matchScore: number;
  appliedDate: string;
  status: ApplicationStatus;
  notes: string;
  source: string;
  timeline: TimelineEvent[];
}

export interface ResumeAnalysis {
  overallScore: number; // Demo score
  atsReadabilityScore: number;
  skillsDetected: string[];
  missingSkills: string[];
  experienceSummary: string;
  educationSummary: string;
  suggestions: string[];
  atsFeedback: string[];
  analyzedAt: string;
}

export interface ResumeDocument {
  id: string;
  fileName: string;
  fileType: 'PDF' | 'DOCX';
  fileSizeBytes: number;
  uploadedAt: string;
  isPrimary: boolean;
  targetRole: string;
  previewExcerpt: string;
  analysis: ResumeAnalysis;
}

export interface AutoApplyRules {
  enabled: boolean;
  isPaused: boolean;
  preferredTitles: string[];
  preferredLocations: string[];
  workModes: WorkMode[];
  minSalaryLpa: number;
  experienceLevel: ExperienceLevel;
  requiredSkills: string[];
  minMatchPercentage: number;
  dailyLimit: number;
  preferredEmploymentType: EmploymentType;
  onlyAboveMatchScore: boolean;
  avoidDuplicates: boolean;
  excludedCompanies: string[];
  excludedKeywords: string[];
  requireResumeCompatibility: boolean;
  requireUserApproval: boolean;
}

export interface AutoApplyLogEntry {
  id: string;
  jobTitle: string;
  companyName: string;
  matchScore: number;
  outcome: 'Matched' | 'Simulated Submission' | 'Needs Review' | 'Skipped (Excluded)';
  reason: string;
  timestamp: string;
}

export interface AutoApplyStats {
  jobsScanned: number;
  jobsMatched: number;
  applicationsAttempted: number;
  applicationsCompleted: number;
  applicationsRequiringReview: number;
}

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  actionUrl?: string;
}

export interface JobSource {
  id: string;
  name: string;
  region: string;
  feedUrl: string;
  jobsImported: number;
  lastSync: string;
  enabled: boolean;
}

export interface AdminActivityLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
  category: 'Verification' | 'Source' | 'Company' | 'Listing';
}

export interface JobFilterCriteria {
  query: string;
  location: string;
  workMode: string;
  experienceLevel: string;
  minSalaryLpa: number;
  employmentType: string;
  skill: string;
  datePosted: 'all' | '24h' | '7d' | '14d' | '30d';
  company: string;
  sortBy: 'match' | 'newest' | 'salary';
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
