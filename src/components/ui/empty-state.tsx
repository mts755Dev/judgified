import { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="relative mb-5">
        <div className="absolute inset-0 bg-dotgrid opacity-60 scale-150" />
        <div className="relative grid place-items-center h-16 w-16 rounded-2xl bg-surface border border-border shadow-soft">
          <Icon className="h-7 w-7 text-coral" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-navy">{title}</h3>
      <p className="text-sm text-muted mt-1.5 max-w-sm leading-relaxed">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
