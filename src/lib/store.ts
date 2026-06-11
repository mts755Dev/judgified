import { STORAGE_KEY } from "./constants";
import { getSeedData } from "./seed";
import type { AppData, Scoresheet } from "./types";

export function getStore(): AppData {
  if (typeof window === "undefined") return getSeedData();
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    const seed = getSeedData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
  return JSON.parse(stored) as AppData;
}

export function saveStore(data: AppData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function resetStore() {
  if (typeof window === "undefined") return;
  const seed = getSeedData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  return seed;
}

export function cloneScoresheet(scoresheet: Scoresheet): Scoresheet {
  return JSON.parse(JSON.stringify(scoresheet));
}

export function getReviewerWorkload(
  data: AppData,
  reviewerId: string
): number {
  return data.assignments.filter(
    (a) =>
      a.reviewerId === reviewerId &&
      (a.status === "assigned" || a.status === "in_progress")
  ).length;
}

export function isReviewerAvailable(
  data: AppData,
  reviewerId: string
): boolean {
  const user = data.users.find((u) => u.id === reviewerId);
  if (!user?.reviewerProfile) return false;
  const profile = user.reviewerProfile;
  if (!profile.isActive || profile.certificationStatus !== "certified")
    return false;
  const workload = getReviewerWorkload(data, reviewerId);
  return workload < profile.workloadLimit;
}

export function updateSubmissionStatus(data: AppData, submissionId: string) {
  const submission = data.submissions.find((s) => s.id === submissionId);
  if (!submission) return;

  const assignments = data.assignments.filter(
    (a) => a.submissionId === submissionId
  );
  const pkg = data.packages.find((p) => p.id === submission.packageId);

  if (assignments.length === 0) {
    submission.status = "open";
  } else if (
    assignments.every((a) => a.status === "completed") &&
    assignments.length >= (pkg?.reviewerCount ?? 1)
  ) {
    submission.status = "completed";
  } else {
    submission.status = "in_progress";
  }
  submission.updatedAt = new Date().toISOString();
}
