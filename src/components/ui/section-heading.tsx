import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <Reveal>
        <div
          className={cn(
            "inline-flex items-center gap-2",
            align === "center" && "justify-center"
          )}
        >
          <span className="h-px w-7 bg-coral" />
          <span className={cn("eyebrow", light ? "text-coral-soft" : "text-coral")}>
            {eyebrow}
          </span>
        </div>
      </Reveal>
      <Reveal delay={80}>
        <h2
          className={cn(
            "font-display text-3xl md:text-[2.6rem] leading-[1.08] mt-4 text-balance",
            light ? "text-white" : "text-navy"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={160}>
          <p
            className={cn(
              "mt-4 leading-relaxed",
              light ? "text-white/65" : "text-muted"
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
