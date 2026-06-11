import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  mark?: "navy" | "coral" | "cream";
  text?: "navy" | "white";
  showText?: boolean;
}

export function Logo({
  className,
  mark = "navy",
  text = "navy",
  showText = true,
}: LogoProps) {
  const markBg =
    mark === "coral" ? "bg-coral" : mark === "cream" ? "bg-cream" : "bg-navy";
  const markFg = mark === "cream" ? "text-navy" : "text-white";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative grid place-items-center h-9 w-9 rounded-xl",
          markBg
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={cn("h-[18px] w-[18px]", markFg)}
        >
          <path
            d="M12 2.5 4 6v6c0 4.5 3.2 7.8 8 9.5 4.8-1.7 8-5 8-9.5V6l-8-3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="m8.6 12 2.2 2.3L15.5 9.6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {showText && (
        <span
          className={cn(
            "font-display text-[1.35rem] leading-none",
            text === "white" ? "text-white" : "text-navy"
          )}
        >
          Judgified
        </span>
      )}
    </span>
  );
}
