"use client";

import { deleteBlogById } from "@/actions/BlogAction";
import { Loader2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function DeleteBlogButton({ id }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm("Delete this blog post? This cannot be undone.")) return;

    setLoading(true);
    const res = await deleteBlogById(id);
    setLoading(false);

    if (!res?.success) {
      toast.error(res?.error || res?.msg || "Delete failed");
    } else {
      toast.success("Blog deleted successfully");
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      aria-label="Delete blog"
      className="flex h-10 cursor-pointer items-center justify-center rounded-lg border px-3 text-xs font-medium transition-colors hover:bg-rose-500/15 disabled:opacity-50"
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
    </button>
  );
}
