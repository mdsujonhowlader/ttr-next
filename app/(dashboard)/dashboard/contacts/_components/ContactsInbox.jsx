"use client";

import { deleteContact, updateContactStatus } from "@/actions/contactAction";
import { Inbox, Mail, Search, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";

const STATUS_STYLES = {
  new: { label: "New", color: "var(--primary)" },
  read: { label: "Read", color: "var(--field-crest)" },
  replied: { label: "Replied", color: "var(--field-mid)" },
  archived: { label: "Archived", color: "var(--muted-foreground)" },
};

export default function ContactsInbox({ initialContacts = [] }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [busyId, setBusyId] = useState("");

  const filtered = useMemo(() => {
    return initialContacts.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          item.name?.toLowerCase().includes(q) ||
          item.email?.toLowerCase().includes(q) ||
          item.message?.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [initialContacts, search, statusFilter]);

  async function handleStatusChange(id, nextStatus) {
    setBusyId(id);
    const res = await updateContactStatus(id, nextStatus);
    setBusyId("");
    if (res?.success) {
      toast.success(res.msg);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Update failed");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this contact inquiry permanently?")) return;
    setBusyId(id);
    const res = await deleteContact(id);
    setBusyId("");
    if (res?.success) {
      toast.success(res.msg);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Delete failed");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="label-mono">Inbox & Leads</span>
        <h1
          className="mt-1 font-sans text-2xl font-semibold tracking-tight"
          style={{ color: "var(--foreground)" }}
        >
          Contact Inquiries ({initialContacts.length})
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Messages submitted from the public contact forms on `/` and `/contacts`.
        </p>
      </div>

      <search className="panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
            style={{ color: "var(--muted-foreground)" }}
          />
          <input
            type="search"
            placeholder="Search by name, email, or message..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="field-line pl-10"
          />
        </div>
        <select
          aria-label="Filter inquiries by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="field-line w-auto min-w-36"
        >
          <option value="all">All statuses</option>
          <option value="new">New</option>
          <option value="read">Read</option>
          <option value="replied">Replied</option>
          <option value="archived">Archived</option>
        </select>
      </search>

      {filtered.length === 0 ? (
        <div className="panel flex flex-col items-center py-16 text-center">
          <Inbox
            className="mb-3 size-10"
            style={{ color: "var(--muted-foreground)" }}
          />
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            No matching contact inquiries.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const badge = STATUS_STYLES[item.status] || STATUS_STYLES.new;
            return (
              <article key={item.id} className="panel space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-sans text-base font-semibold">
                        {item.name}
                      </h2>
                      <span
                        className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase"
                        style={{
                          borderColor: `color-mix(in oklab, ${badge.color} 40%, transparent)`,
                          background: `color-mix(in oklab, ${badge.color} 14%, transparent)`,
                          color: badge.color,
                        }}
                      >
                        {badge.label}
                      </span>
                    </div>
                    <p
                      className="mt-0.5 font-mono text-xs"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {item.email}
                      {item.createdAt &&
                        ` · ${new Date(item.createdAt).toLocaleString()}`}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${item.email}?subject=${encodeURIComponent(
                        "Re: Your inquiry at The Tech Resolver"
                      )}`}
                      className="btn-ghost px-3 py-1.5 text-xs"
                    >
                      <Mail className="size-3.5" />
                      Reply
                    </a>
                    <select
                      aria-label={`Status for ${item.name}`}
                      value={item.status}
                      disabled={busyId === item.id}
                      onChange={(e) =>
                        handleStatusChange(item.id, e.target.value)
                      }
                      className="field-line w-auto py-1.5 text-xs"
                    >
                      <option value="new">New</option>
                      <option value="read">Read</option>
                      <option value="replied">Replied</option>
                      <option value="archived">Archived</option>
                    </select>
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Delete inquiry from ${item.name}`}
                      className="btn-ghost px-2.5 py-1.5 text-xs"
                      style={{ color: "var(--field-dim)" }}
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>

                <p
                  className="rounded-xl border p-4 text-sm leading-relaxed whitespace-pre-wrap"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--muted)",
                    color: "var(--foreground)",
                  }}
                >
                  {item.message}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
