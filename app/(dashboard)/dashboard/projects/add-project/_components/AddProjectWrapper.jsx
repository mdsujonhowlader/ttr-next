"use client";

import { createProjectTab } from "@/actions/projectsAction";
import { ArrowLeft, Check, Folder, Loader2, Plus, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import AllFileGellary from "../../../../_components/gallery/AllFileGellary";

export default function AddProjectWrapper({ safeImages }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [tabName, setTabName] = useState("");
  const [tabShortDes, setTabShortDes] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);

    const fd = new FormData();
    fd.append("tabName", tabName);
    fd.append("tabShortDes", tabShortDes);
    fd.append("tabIcon", selectedIcon?._id || "");

    const res = await createProjectTab(fd);
    setSaving(false);

    if (res?.success) {
      toast.success(res.msg);
      router.push("/dashboard/projects/view-projects");
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Failed to create category");
    }
  }

  return (
    <>
      <AllFileGellary
        images={safeImages}
        setShowGallery={setShowGallery}
        onSelect={(img) => {
          setSelectedIcon(img);
          setShowGallery(false);
        }}
        showGallery={showGallery}
      />

      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <Link
            href="/dashboard/projects/view-projects"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--primary)]"
            style={{ color: "var(--muted-foreground)" }}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Projects
          </Link>
        </div>

        <div className="panel overflow-hidden p-0">
          <div
            className="flex items-center gap-4 border-b px-6 py-5"
            style={{ borderColor: "var(--border)" }}
          >
            <div
              className="flex size-12 items-center justify-center rounded-xl border"
              style={{
                borderColor: "color-mix(in oklab, var(--primary) 35%, transparent)",
                background: "color-mix(in oklab, var(--primary) 12%, transparent)",
                color: "var(--primary)",
              }}
            >
              <Folder className="size-5" aria-hidden="true" />
            </div>
            <div>
              <span className="label-mono">Projects</span>
              <h1
                className="mt-0.5 font-sans text-xl font-semibold"
                style={{ color: "var(--foreground)" }}
              >
                Create Project Category
              </h1>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 p-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="new-tab-name" className="label-mono block">
                    Category Name *
                  </label>
                  <input
                    id="new-tab-name"
                    name="tabName"
                    type="text"
                    placeholder="e.g., Web Platforms, AI Systems"
                    value={tabName}
                    onChange={(e) => setTabName(e.target.value)}
                    required
                    className="field-line"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="new-tab-desc" className="label-mono block">
                    Description *
                  </label>
                  <textarea
                    id="new-tab-desc"
                    name="tabShortDes"
                    placeholder="Describe what projects belong in this category"
                    value={tabShortDes}
                    onChange={(e) => setTabShortDes(e.target.value)}
                    rows={4}
                    required
                    className="field-line"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <span className="label-mono block">Category Icon *</span>
                {selectedIcon ? (
                  <div className="relative inline-block">
                    <div
                      className="relative size-32 overflow-hidden rounded-xl border-2"
                      style={{ borderColor: "var(--primary)" }}
                    >
                      <Image
                        src={selectedIcon.url}
                        alt="Selected icon"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedIcon(null)}
                      aria-label="Remove selected icon"
                      className="absolute -top-2 -right-2 flex size-7 cursor-pointer items-center justify-center rounded-full bg-rose-600 text-white shadow-md hover:bg-rose-700"
                    >
                      <X className="size-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowGallery(true)}
                    className="flex h-36 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed transition-colors hover:border-[var(--primary)]"
                    style={{
                      borderColor: "var(--border-strong)",
                      background: "var(--muted)",
                      color: "var(--muted-foreground)",
                    }}
                  >
                    <Plus className="size-6" />
                    <span className="text-sm font-medium">
                      Select from Media Library
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div
              className="flex items-center justify-end gap-3 border-t pt-5"
              style={{ borderColor: "var(--border)" }}
            >
              <Link
                href="/dashboard/projects/view-projects"
                className="btn-ghost px-4 py-2.5 text-sm"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={saving}
                className="btn-brand px-6 py-2.5 text-sm disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Check className="size-4" />
                    Create Category
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
