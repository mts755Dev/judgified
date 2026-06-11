import { cn } from "@/lib/utils";

const variants = {
  default: "bg-cream text-foreground border border-border",
  open: "bg-sky-50 text-sky-700 border border-sky-200",
  in_progress: "bg-amber-50 text-amber-700 border border-amber-200",
  completed: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  assigned: "bg-sky-50 text-sky-700 border border-sky-200",
  certified: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  pending: "bg-amber-50 text-amber-700 border border-amber-200",
  expired: "bg-red-50 text-red-700 border border-red-200",
  inactive: "bg-gray-100 text-gray-600 border border-gray-200",
  active: "bg-emerald-50 text-emerald-700 border border-emerald-200",
};

const dots = {
  default: "bg-muted",
  open: "bg-sky-500",
  in_progress: "bg-amber-500",
  completed: "bg-emerald-500",
  assigned: "bg-sky-500",
  certified: "bg-emerald-500",
  pending: "bg-amber-500",
  expired: "bg-red-500",
  inactive: "bg-gray-400",
  active: "bg-emerald-500",
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  dot?: boolean;
}

export function Badge({ children, variant = "default", className, dot = true }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
        variants[variant],
        className
      )}
    >
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", dots[variant])} />}
      {children}
    </span>
  );
}
