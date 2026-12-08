"use client";

import { deleteProjectTab } from "@/actions/projectsAction";
import { Loader2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function DeleteProjectTabButton({ tabId, tabName }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (
      !confirm(
        `Delete "${tabName}"? All projects inside this category will also be deleted.`
      )
    ) {
      return;
    }

    setLoading(true);
    const res = await deleteProjectTab(tabId);
    setLoading(false);

    if (res?.success) {
      toast.success(res.msg);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Delete failed");
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      aria-label={`Delete category ${tabName}`}
      className="flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors hover:bg-rose-500/15 disabled:opacity-50"
      style={{
        borderColor: "color-mix(in oklab, var(--field-dim) 35%, transparent)",
        color: "var(--field-dim)",
      }}
    >
      {loading ? (
        <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
      ) : (
        <Trash2 className="size-3.5" aria-hidden="true" />
      )}
      <span>Delete</span>
    </button>
  );
}
