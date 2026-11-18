import { cn } from "@/lib/utils";

export default function PageHero({
  eyebrow,
  title,
  description,
  children,
  className,
  titleClassName,
}) {
  return (
    <section
      className={cn("relative overflow-hidden border-b", className)}
      style={{ borderColor: "var(--border)" }}
    >
      <div className="pixel-field hero-pixels pointer-events-none absolute inset-0 opacity-70" />

      <div className="site-container relative py-14 sm:py-20">
        <div className="max-w-3xl">
          {eyebrow ? (
            <div className="mb-5 flex items-center gap-2">
              <span className="size-1.5" style={{ background: "var(--primary)" }} />
              <span className="label-mono">{eyebrow}</span>
            </div>
          ) : null}

          <h1
            className={cn(
              "font-sans text-[clamp(2.5rem,8vw,4.75rem)] leading-[0.96] font-semibold tracking-[-0.05em] text-balance",
              titleClassName
            )}
            style={{ color: "var(--foreground)" }}
          >
            {title}
          </h1>

          {description ? (
            <p className="section-subtitle max-w-2xl text-pretty">{description}</p>
          ) : null}
        </div>

        {children}
      </div>
    </section>
  );
}
