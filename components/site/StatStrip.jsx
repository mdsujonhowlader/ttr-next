import { cn } from "@/lib/utils";

export default function StatStrip({ stats = [], className }) {
  if (stats.length === 0) return null;

  return (
    <div
      className={cn("grid grid-cols-2 border-t sm:grid-cols-4", className)}
      style={{ borderColor: "var(--border)" }}
    >
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className="border-b border-r p-4 last:border-r-0 sm:last:border-r"
          style={{ borderColor: "var(--border)" }}
        >
          <p
            className="font-sans text-2xl font-semibold tracking-tight"
            style={{ color: index === 1 ? "var(--primary)" : "var(--foreground)" }}
          >
            {stat.value}
          </p>
          <p className="label-mono mt-1">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
