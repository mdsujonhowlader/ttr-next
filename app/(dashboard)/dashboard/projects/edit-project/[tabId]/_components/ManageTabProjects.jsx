"use client";

import {
  deleteProject,
  updateProject,
  updateProjectTab,
} from "@/actions/projectsAction";
import {
  ArrowLeft,
  ExternalLink,
  Folder,
  ImageIcon,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import AllFileGellary from "../../../../../_components/gallery/AllFileGellary";

export default function ManageTabProjects({ tab, safeImages }) {
  const router = useRouter();
  const [editingSlug, setEditingSlug] = useState(null);
  const [editingCategory, setEditingCategory] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [galleryMode, setGalleryMode] = useState("project");
  const [saving, setSaving] = useState(false);
  const [savingCategory, setSavingCategory] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [catForm, setCatForm] = useState({
    tabName: tab.tabName || "",
    tabShortDes: tab.tabShortDes || "",
    tabIconId: tab.tabIcon?._id || "",
    tabIconUrl: tab.tabIcon?.url || "",
  });

  function startEdit(project) {
    setEditingSlug(project.slug);
    setEditForm({
      projectName: project.projectName,
      slug: project.slug,
      projectShortDesc: project.projectShortDesc,
      projectLongDesc: project.projectLongDesc || "",
      tags: project.tags?.join(", ") || "",
      projectImageId: project.projectImageId || "",
      projectImageUrl: project.projectImageUrl || "",
    });
  }

  async function handleUpdate(e) {
    e.preventDefault();
    setSaving(true);
    const fd = new FormData();
    fd.append("projectName", editForm.projectName);
    fd.append("slug", editForm.slug);
    fd.append("projectImage", editForm.projectImageId);
    fd.append("tags", editForm.tags);
    fd.append("projectShortDesc", editForm.projectShortDesc);
    fd.append("projectLongDesc", editForm.projectLongDesc);

    const res = await updateProject(tab._id, editingSlug, fd);
    setSaving(false);

    if (res?.success) {
      toast.success(res.msg);
      setEditingSlug(null);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Failed to update project");
    }
  }

  async function handleCategoryUpdate(e) {
    e.preventDefault();
    setSavingCategory(true);
    const fd = new FormData();
    fd.append("tabName", catForm.tabName);
    fd.append("tabShortDes", catForm.tabShortDes);
    fd.append("tabIcon", catForm.tabIconId);

    const res = await updateProjectTab(tab._id, fd);
    setSavingCategory(false);

    if (res?.success) {
      toast.success(res.msg);
      setEditingCategory(false);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Failed to update category");
    }
  }

  async function handleDelete(slug, projectName) {
    if (!confirm(`Delete "${projectName}"? This cannot be undone.`)) return;
    setDeleting(slug);
    const res = await deleteProject(tab._id, slug);
    setDeleting(null);
    if (res?.success) {
      toast.success(res.msg);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Delete failed");
    }
  }

  function handleGallerySelect(img) {
    if (galleryMode === "category") {
      setCatForm((prev) => ({
        ...prev,
        tabIconId: img._id,
        tabIconUrl: img.url,
      }));
    } else {
      setEditForm((prev) => ({
        ...prev,
        projectImageId: img._id,
        projectImageUrl: img.url,
      }));
    }
    setShowGallery(false);
  }

  return (
    <>
      <AllFileGellary
        images={safeImages}
        setShowGallery={setShowGallery}
        onSelect={handleGallerySelect}
        showGallery={showGallery}
      />

      <div className="mx-auto max-w-5xl space-y-6">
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
            className="border-b p-6"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border"
                  style={{
                    borderColor: "var(--border-strong)",
                    background: "var(--muted)",
                  }}
                >
                  {tab.tabIcon?.url ? (
                    <Image
                      src={tab.tabIcon.url}
                      alt={tab.tabName}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <Folder className="size-6" style={{ color: "var(--primary)" }} />
                  )}
                </div>
                <div>
                  <span className="label-mono">Project Category</span>
                  <h1
                    className="mt-0.5 font-sans text-2xl font-semibold tracking-tight"
                    style={{ color: "var(--foreground)" }}
                  >
                    {tab.tabName}
                  </h1>
                  <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                    {tab.projects?.length || 0} project
                    {tab.projects?.length === 1 ? "" : "s"}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingCategory(!editingCategory)}
                  className="btn-ghost px-3.5 py-2 text-xs"
                >
                  <Pencil className="size-3.5" aria-hidden="true" />
                  {editingCategory ? "Close Category Editor" : "Edit Category"}
                </button>
                <Link
                  href="/dashboard/projects/add-project-to-tab"
                  className="btn-brand px-4 py-2 text-xs"
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                  Add Project
                </Link>
              </div>
            </div>

            {editingCategory && (
              <form
                onSubmit={handleCategoryUpdate}
                className="mt-5 space-y-4 rounded-xl border p-4"
                style={{
                  borderColor: "var(--border-strong)",
                  background: "var(--muted)",
                }}
              >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="cat-name" className="label-mono block">
                      Category Name
                    </label>
                    <input
                      id="cat-name"
                      type="text"
                      value={catForm.tabName}
                      onChange={(e) =>
                        setCatForm((p) => ({ ...p, tabName: e.target.value }))
                      }
                      required
                      className="field-line"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="label-mono block">Category Icon</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setGalleryMode("category");
                          setShowGallery(true);
                        }}
                        className="btn-ghost px-3.5 py-2 text-xs"
                      >
                        <ImageIcon className="size-3.5" aria-hidden="true" />
                        Change Icon
                      </button>
                      {catForm.tabIconUrl && (
                        <div
                          className="relative size-10 overflow-hidden rounded-lg border"
                          style={{ borderColor: "var(--primary)" }}
                        >
                          <Image
                            src={catForm.tabIconUrl}
                            alt="Category icon preview"
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="cat-desc" className="label-mono block">
                    Category Description
                  </label>
                  <textarea
                    id="cat-desc"
                    rows={2}
                    value={catForm.tabShortDes}
                    onChange={(e) =>
                      setCatForm((p) => ({ ...p, tabShortDes: e.target.value }))
                    }
                    required
                    className="field-line"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingCategory(false)}
                    className="btn-ghost px-3.5 py-2 text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingCategory}
                    className="btn-brand px-4 py-2 text-xs disabled:opacity-60"
                  >
                    {savingCategory ? (
                      <Loader2 className="size-3.5 animate-spin" />
                    ) : (
                      <Save className="size-3.5" />
                    )}
                    Save Category
                  </button>
                </div>
              </form>
            )}
          </div>

          {tab.projects?.length > 0 ? (
            <div className="space-y-4 p-6">
              {tab.projects.map((project) => (
                <div
                  key={project.slug}
                  className="overflow-hidden rounded-xl border"
                  style={{
                    borderColor: "var(--border)",
                    background: "color-mix(in oklab, var(--muted) 45%, var(--card))",
                  }}
                >
                  {editingSlug === project.slug ? (
                    <form onSubmit={handleUpdate} className="space-y-4 p-5">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-1.5">
                          <label className="label-mono block">Project Name</label>
                          <input
                            type="text"
                            value={editForm.projectName}
                            onChange={(e) =>
                              setEditForm((prev) => ({
                                ...prev,
                                projectName: e.target.value,
                              }))
                            }
                            required
                            className="field-line"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="label-mono block">Slug</label>
                          <input
                            type="text"
                            value={editForm.slug}
                            onChange={(e) =>
                              setEditForm((prev) => ({
                                ...prev,
                                slug: e.target.value,
                              }))
                            }
                            required
                            className="field-line font-mono text-xs"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="label-mono block">
                          Tags (comma separated)
                        </label>
                        <input
                          type="text"
                          value={editForm.tags}
                          onChange={(e) =>
                            setEditForm((prev) => ({
                              ...prev,
                              tags: e.target.value,
                            }))
                          }
                          placeholder="Next.js, AI, PostgreSQL"
                          className="field-line"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="label-mono block">
                          Short Description
                        </label>
                        <textarea
                          value={editForm.projectShortDesc}
                          onChange={(e) =>
                            setEditForm((prev) => ({
                              ...prev,
                              projectShortDesc: e.target.value,
                            }))
                          }
                          rows={2}
                          required
                          className="field-line"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="label-mono block">
                          Full Description
                        </label>
                        <textarea
                          value={editForm.projectLongDesc}
                          onChange={(e) =>
                            setEditForm((prev) => ({
                              ...prev,
                              projectLongDesc: e.target.value,
                            }))
                          }
                          rows={4}
                          className="field-line"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <span className="label-mono block">Thumbnail</span>
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setGalleryMode("project");
                              setShowGallery(true);
                            }}
                            className="btn-ghost px-3.5 py-2 text-xs"
                          >
                            <ImageIcon className="size-3.5" aria-hidden="true" />
                            Change Image
                          </button>
                          {editForm.projectImageUrl && (
                            <div
                              className="relative h-14 w-20 overflow-hidden rounded-lg border"
                              style={{ borderColor: "var(--primary)" }}
                            >
                              <Image
                                src={editForm.projectImageUrl}
                                alt="Selected project thumbnail"
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}
                        </div>
                      </div>

                      <div
                        className="flex items-center justify-end gap-2 border-t pt-4"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <button
                          type="button"
                          onClick={() => setEditingSlug(null)}
                          className="btn-ghost px-4 py-2 text-xs"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={saving}
                          className="btn-brand px-4 py-2 text-xs disabled:opacity-60"
                        >
                          {saving ? (
                            <Loader2 className="size-3.5 animate-spin" />
                          ) : (
                            <Save className="size-3.5" />
                          )}
                          {saving ? "Saving..." : "Save Changes"}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start">
                      <div
                        className="relative h-24 w-full shrink-0 overflow-hidden rounded-lg border sm:size-20"
                        style={{
                          borderColor: "var(--border)",
                          background: "var(--muted)",
                        }}
                      >
                        {project.projectImageUrl ? (
                          <Image
                            src={project.projectImageUrl}
                            alt={project.projectName}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div
                            className="flex h-full items-center justify-center text-xs"
                            style={{ color: "var(--muted-foreground)" }}
                          >
                            No Img
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h3
                              className="font-sans text-base font-semibold"
                              style={{ color: "var(--foreground)" }}
                            >
                              {project.projectName}
                            </h3>
                            <span
                              className="font-mono text-xs"
                              style={{ color: "var(--muted-foreground)" }}
                            >
                              /projects/{project.slug}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            {project.slug && (
                              <Link
                                href={`/projects/${project.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-ghost px-2.5 py-1.5 text-xs"
                                title="View public case study"
                              >
                                <ExternalLink className="size-3.5" />
                              </Link>
                            )}
                            <button
                              type="button"
                              onClick={() => startEdit(project)}
                              className="btn-brand px-3 py-1.5 text-xs"
                            >
                              <Pencil className="size-3.5" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(project.slug, project.projectName)
                              }
                              disabled={deleting === project.slug}
                              aria-label={`Delete ${project.projectName}`}
                              className="flex size-9 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:bg-rose-500/15 disabled:opacity-50"
                              style={{
                                borderColor:
                                  "color-mix(in oklab, var(--field-dim) 35%, transparent)",
                                color: "var(--field-dim)",
                              }}
                            >
                              {deleting === project.slug ? (
                                <Loader2 className="size-3.5 animate-spin" />
                              ) : (
                                <Trash2 className="size-3.5" />
                              )}
                            </button>
                          </div>
                        </div>
                        {project.tags?.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border px-2 py-0.5 font-mono text-[11px]"
                                style={{
                                  borderColor:
                                    "color-mix(in oklab, var(--primary) 30%, transparent)",
                                  background:
                                    "color-mix(in oklab, var(--primary) 12%, transparent)",
                                  color: "var(--primary)",
                                }}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                        <p
                          className="mt-2 line-clamp-2 text-sm"
                          style={{ color: "var(--muted-foreground)" }}
                        >
                          {project.projectShortDesc}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <Folder
                className="mx-auto mb-3 size-10"
                style={{ color: "var(--muted-foreground)" }}
              />
              <p className="mb-4 text-sm" style={{ color: "var(--muted-foreground)" }}>
                No projects in this category yet.
              </p>
              <Link
                href="/dashboard/projects/add-project-to-tab"
                className="btn-brand px-4 py-2.5 text-sm"
              >
                <Plus className="size-4" />
                Add First Project
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
