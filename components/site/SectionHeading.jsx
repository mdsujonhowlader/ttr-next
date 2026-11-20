import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  id,
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            "mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1",
            align === "center" && "justify-center"
          )}
          style={{
            borderColor: "var(--border-strong)",
            background: "color-mix(in oklab, var(--muted) 70%, transparent)",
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
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "section-subtitle",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
