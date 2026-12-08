"use client";

import { deleteSubscriber } from "@/actions/newsletterAction";
import { Download, Mail, Search, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";

export default function SubscribersManager({ initialSubscribers = [] }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return initialSubscribers;
    const q = search.trim().toLowerCase();
    return initialSubscribers.filter((s) => s.email.toLowerCase().includes(q));
  }, [initialSubscribers, search]);

  function exportCsv() {
    const rows = [
      ["Email", "Status", "Subscribed At"],
      ...filtered.map((s) => [s.email, s.status, s.createdAt]),
    ];
    const csv = rows
      .map((r) => r.map((v) => `"${String(v || "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleDelete(id, email) {
    if (!confirm(`Remove ${email} from newsletter subscribers?`)) return;
    setDeletingId(id);
    const res = await deleteSubscriber(id);
    setDeletingId("");
    if (res?.success) {
      toast.success(res.msg);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Delete failed");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="label-mono">Inbox & Growth</span>
          <h1
            className="mt-1 font-sans text-2xl font-semibold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            Newsletter Subscribers ({initialSubscribers.length})
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Audience emails captured from the footer newsletter form.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          disabled={filtered.length === 0}
          className="btn-brand px-4 py-2.5 text-sm disabled:opacity-50"
        >
          <Download className="size-4" />
          Export CSV
        </button>
      </div>

      <search className="panel p-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
            style={{ color: "var(--muted-foreground)" }}
          />
          <input
            type="search"
            placeholder="Search subscribers by email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="field-line pl-10"
          />
        </div>
      </search>

      {filtered.length === 0 ? (
        <div className="panel flex flex-col items-center py-16 text-center">
          <Mail
            className="mb-3 size-10"
            style={{ color: "var(--muted-foreground)" }}
          />
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            No subscribers found.
          </p>
        </div>
      ) : (
        <div
          tabIndex={0}
          role="region"
          aria-label="Newsletter subscribers table"
          className="panel overflow-x-auto p-0"
        >
          <table className="w-full text-left text-sm">
            <thead>
              <tr
                className="border-b font-mono text-[11px] uppercase"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--muted-foreground)",
                }}
              >
                <th className="px-5 py-3.5">Email</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Subscribed</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((sub) => (
                <tr
                  key={sub.id}
                  className="border-b last:border-b-0"
                  style={{ borderColor: "var(--border)" }}
                >
                  <th
                    scope="row"
                    className="px-5 py-3.5 font-medium"
                    style={{ color: "var(--foreground)" }}
                  >
                    {sub.email}
                  </th>
                  <td className="px-5 py-3.5">
                    <span
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase"
                      style={{
                        borderColor:
                          "color-mix(in oklab, var(--primary) 35%, transparent)",
                        background:
                          "color-mix(in oklab, var(--primary) 12%, transparent)",
                        color: "var(--primary)",
                      }}
                    >
                      {sub.status}
                    </span>
                  </td>
                  <td
                    className="px-5 py-3.5 font-mono text-xs"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {sub.createdAt
                      ? new Date(sub.createdAt).toLocaleDateString()
                      : "—"}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      disabled={deletingId === sub.id}
                      onClick={() => handleDelete(sub.id, sub.email)}
                      aria-label={`Remove ${sub.email}`}
                      className="btn-ghost px-2.5 py-1.5 text-xs"
                      style={{ color: "var(--field-dim)" }}
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
