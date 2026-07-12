import { cn } from "@/lib/utils";

export function GlassCard({
  className,
  children,
  hover = true,
}: {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass rounded-3xl shadow-xl shadow-ink-950/5 dark:shadow-black/30",
        hover &&
          "transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand-600/10",
        className
      )}
    >
      {children}
    </div>
  );
}
