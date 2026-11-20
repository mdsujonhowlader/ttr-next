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
      className={cn("relative isolate overflow-hidden border-b", className)}
      style={{ borderColor: "var(--border)" }}
    >
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(65% 55% at 50% 0%, color-mix(in oklab, var(--primary) 13%, transparent), transparent 70%), radial-gradient(45% 45% at 80% 10%, color-mix(in oklab, var(--field-crest) 9%, transparent), transparent 65%)",
        }}
      />

      <div className="site-container relative py-12 sm:py-18 lg:py-24">
        <div className="max-w-3xl">
          {eyebrow ? (
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1 sm:mb-6"
              style={{
                borderColor: "var(--border-strong)",
                background: "color-mix(in oklab, var(--card) 80%, transparent)",
              }}
            >
              <span
                className="size-1.5 rounded-full"
                style={{ background: "var(--primary)" }}
                aria-hidden="true"
              />
              <span className="label-mono">{eyebrow}</span>
            </div>
          ) : null}

          <h1
            className={cn(
              "font-sans text-[clamp(1.85rem,1.15rem+3.4vw,4.1rem)] leading-[1.06] font-semibold tracking-[-0.04em] text-balance",
              titleClassName
            )}
            style={{ color: "var(--foreground)" }}
          >
            {title}
          </h1>

          {description ? (
            <p className="section-subtitle mt-4 max-w-[58ch] text-sm sm:mt-5 sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>

        {children}
      </div>
    </section>
  );
}
