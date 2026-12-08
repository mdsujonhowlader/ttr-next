import {
  getAnalyticsSummary,
  getDashboardStats,
} from "@/actions/dashboardAction";
import { Activity, Eye, Globe, TrendingUp } from "lucide-react";

export default async function DashboardAnalyticsPage() {
  const [stats, summary] = await Promise.all([
    getDashboardStats(),
    getAnalyticsSummary(),
  ]);

  const maxDaily = Math.max(
    1,
    ...(summary.dailyTrend || []).map((d) => d.visits)
  );

  return (
    <div className="space-y-6">
      <div>
        <span className="label-mono">Telemetry</span>
        <h1
          className="mt-1 font-sans text-2xl font-semibold tracking-tight"
          style={{ color: "var(--foreground)" }}
        >
          Site Analytics
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Real-time page views captured across your public routes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "Total Visits", value: stats.visitors, icon: Eye },
          { label: "Last 7 Days", value: stats.visitorsWeek, icon: TrendingUp },
          { label: "Today", value: stats.visitorsToday, icon: Activity },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="panel flex items-center justify-between">
              <div>
                <span className="label-mono">{card.label}</span>
                <p className="mt-2 font-sans text-3xl font-semibold tabular-nums">
                  {card.value.toLocaleString()}
                </p>
              </div>
              <span
                className="flex size-11 items-center justify-center rounded-xl border"
                style={{
                  borderColor:
                    "color-mix(in oklab, var(--primary) 30%, transparent)",
                  background:
                    "color-mix(in oklab, var(--primary) 12%, transparent)",
                  color: "var(--primary)",
                }}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="panel space-y-4">
          <span className="label-mono block">7-Day Traffic Trend</span>
          {summary.dailyTrend.length === 0 ? (
            <p className="py-8 text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
              No visits recorded in the last 7 days yet.
            </p>
          ) : (
            <div className="space-y-3">
              {summary.dailyTrend.map((d) => (
                <div key={d.day} className="space-y-1">
                  <div className="flex justify-between font-mono text-xs">
                    <span style={{ color: "var(--muted-foreground)" }}>{d.day}</span>
                    <span className="tabular-nums">{d.visits}</span>
                  </div>
                  <div
                    className="h-2 overflow-hidden rounded-full"
                    style={{ background: "var(--muted)" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.max(4, Math.round((d.visits / maxDaily) * 100))}%`,
                        background: "var(--primary)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel space-y-4">
          <span className="label-mono block">Top Pages</span>
          {summary.topPages.length === 0 ? (
            <p className="py-8 text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
              No page views recorded yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              {summary.topPages.map((p) => (
                <div
                  key={p.page}
                  className="flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--muted)",
                  }}
                >
                  <span className="flex items-center gap-2 truncate font-mono text-xs">
                    <Globe className="size-3.5 shrink-0" style={{ color: "var(--primary)" }} />
                    {p.page}
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    {p.visits}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-label="Recent page visits"
        className="panel overflow-x-auto p-0"
      >
        <div
          className="border-b px-5 py-4"
          style={{ borderColor: "var(--border)" }}
        >
          <span className="label-mono">Recent Visits (Latest 20)</span>
        </div>
        <table className="w-full text-left text-xs">
          <thead>
            <tr
              className="border-b font-mono uppercase"
              style={{
                borderColor: "var(--border)",
                color: "var(--muted-foreground)",
              }}
            >
              <th className="px-5 py-3">Page</th>
              <th className="px-5 py-3">IP</th>
              <th className="px-5 py-3">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {summary.recentVisits.map((v) => (
              <tr
                key={v.id}
                className="border-b last:border-b-0"
                style={{ borderColor: "var(--border)" }}
              >
                <td className="px-5 py-3 font-mono">{v.page}</td>
                <td
                  className="px-5 py-3 font-mono"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {v.ip}
                </td>
                <td
                  className="px-5 py-3 font-mono"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {v.visitedAt ? new Date(v.visitedAt).toLocaleString() : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
