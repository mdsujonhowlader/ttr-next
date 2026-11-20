import { cn } from "@/lib/utils";
import SpotlightCard from "./SpotlightCard";

export default function StatStrip({ stats = [], className }) {
  if (stats.length === 0) return null;

  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4",
        className
      )}
    >
      {stats.map((stat, index) => (
        <SpotlightCard key={stat.label} className="p-5 sm:p-6">
          <p
            className="font-sans text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl"
            style={{
              color: index === 1 ? "var(--primary)" : "var(--foreground)",
            }}
          >
            {stat.value}
          </p>
          <p className="label-mono mt-1.5">{stat.label}</p>
        </SpotlightCard>
      ))}
    </div>
  );
}
