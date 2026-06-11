export type UserRole = "admin" | "reviewer";

export type CertificationStatus = "pending" | "certified" | "expired";

export type CriteriaType = "numeric" | "dropdown" | "comment";

export type SubmissionStatus = "open" | "in_progress" | "completed";

export type AssignmentStatus = "assigned" | "in_progress" | "completed";

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  reviewerProfile?: ReviewerProfile;
}

export interface ReviewerProfile {
  certificationStatus: CertificationStatus;
  certificationDate?: string;
  certificationExpiry?: string;
  isActive: boolean;
  workloadLimit: number;
  payoutRate: number;
  specialties: string[];
  bio?: string;
}

export interface ScoringCriteria {
  id: string;
  name: string;
  description?: string;
  type: CriteriaType;
  maxScore?: number;
  options?: string[];
  required: boolean;
}

export interface ScoresheetCategory {
  id: string;
  name: string;
  criteria: ScoringCriteria[];
}

export interface Scoresheet {
  id: string;
  name: string;
  description: string;
  categories: ScoresheetCategory[];
  createdAt: string;
  updatedAt: string;
}

export interface ReviewPackage {
  id: string;
  name: string;
  description: string;
  scoresheetId: string;
  payoutAmount: number;
  reviewerCount: number;
}

export interface Submission {
  id: string;
  teamName: string;
  organizationName: string;
  division: string;
  level: string;
  eventType: string;
  videoUrl: string;
  notesForReviewers: string;
  packageId: string;
  status: SubmissionStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CriteriaResponse {
  criteriaId: string;
  numericValue?: number;
  dropdownValue?: string;
  commentValue?: string;
}

export interface Assignment {
  id: string;
  submissionId: string;
  reviewerId: string;
  status: AssignmentStatus;
  reviewerNotes?: string;
  adminNotes?: string;
  payoutAmount: number;
  scoresheetId: string;
  scoresheetSnapshot?: Scoresheet;
  responses?: CriteriaResponse[];
  writtenFeedback?: string;
  summaryFeedback?: string;
  assignedAt: string;
  completedAt?: string;
}

export interface Session {
  userId: string;
  role: UserRole;
}

export interface AppData {
  users: User[];
  scoresheets: Scoresheet[];
  packages: ReviewPackage[];
  submissions: Submission[];
  assignments: Assignment[];
}
