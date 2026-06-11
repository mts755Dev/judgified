export function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-full border-2 border-border" />
          <div className="absolute inset-0 rounded-full border-2 border-coral border-t-transparent animate-spin" />
        </div>
        <p className="text-sm text-muted font-medium">Loading workspace…</p>
      </div>
    </div>
  );
}
