import { cn } from "@/lib/utils";

export default function SectionHeading({ eyebrow, title, description, align = "left", className }) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <div className="mb-4 flex items-center gap-2">
          <span className="size-1.5" style={{ background: "var(--primary)" }} />
          <span className="label-mono">{eyebrow}</span>
        </div>
      ) : null}
      <h2 className="section-title text-balance">{title}</h2>
      {description ? (
        <p className="section-subtitle text-pretty">{description}</p>
      ) : null}
    </div>
  );
}
