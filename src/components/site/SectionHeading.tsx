import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  onInk = false,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  onInk?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p
        className={cn(
          "inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase",
          onInk ? "text-ink-muted" : "text-primary",
        )}
      >
        <span className="bg-brand-gradient h-0.5 w-6 rounded-full" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 text-3xl leading-tight font-semibold text-balance sm:text-4xl",
          onInk ? "text-ink-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            onInk ? "text-ink-muted" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
