import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <Reveal>
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em]",
              light
                ? "border-white/20 bg-white/10 text-brand-200"
                : "border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-950/40 dark:text-brand-300"
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            {eyebrow}
          </span>
        </Reveal>
      ) : null}
      <Reveal delay={0.1}>
        <h2
          className={cn(
            "mt-4 text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl",
            light ? "text-white" : "text-foreground"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.2}>
          <p
            className={cn(
              "mt-4 text-balance text-base sm:text-lg",
              light ? "text-white/70" : "text-ink-500 dark:text-ink-300"
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
