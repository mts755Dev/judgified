export const STORAGE_KEY = "judgified_data";
export const AUTH_KEY = "judgified_session";

export const DIVISIONS = [
  "Tiny",
  "Mini",
  "Youth",
  "Junior",
  "Senior",
  "Open",
  "International",
] as const;

export const LEVELS = ["1", "2", "3", "4", "4.2", "5", "6", "7"] as const;

export const EVENT_TYPES = [
  "Regional",
  "National",
  "Worlds",
  "Summit",
  "Local",
  "Practice Review",
] as const;

export const SPECIALTIES = [
  "Stunts",
  "Tumbling",
  "Jumps",
  "Dance",
  "Choreography",
  "Overall",
] as const;

export const NAV_ADMIN = [
  { href: "/admin", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/admin/submissions", label: "Submissions", icon: "Video" },
  { href: "/admin/reviewers", label: "Reviewers", icon: "Users" },
  { href: "/admin/scoresheets", label: "Scoresheets", icon: "ClipboardList" },
  { href: "/admin/activity", label: "Activity Report", icon: "BarChart3" },
] as const;

export const NAV_REVIEWER = [
  { href: "/reviewer", label: "My Reviews", icon: "ClipboardCheck" },
  { href: "/reviewer/history", label: "History", icon: "History" },
] as const;
