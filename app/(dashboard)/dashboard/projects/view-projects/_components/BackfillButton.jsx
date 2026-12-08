"use client";

import { backfillProjectSlugs } from "@/actions/projectsAction";
import { RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function BackfillButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    const res = await backfillProjectSlugs();
    setLoading(false);
    if (res?.success) {
      toast.success(res.msg);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Backfill failed");
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="btn-ghost px-3 py-2 text-xs disabled:opacity-50"
    >
      <RefreshCw
        className={`size-3.5 ${loading ? "animate-spin" : ""}`}
        aria-hidden="true"
      />
      <span>{loading ? "Fixing..." : "Fix Missing Slugs"}</span>
    </button>
  );
}
