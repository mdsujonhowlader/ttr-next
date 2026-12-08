"use client";

import { postServices, updateService } from "@/actions/servicAction";
import { ArrowLeft, FileText, ImageIcon, Layers, Loader2, Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import toast from "react-hot-toast";
import TiptapEditor from "../rich-text-editor/TiptapEditor";
import FileUploaderButton from "./FileUploaderButton";
import IconUploaderButton from "./IconUploaderButton";

export default function ServiceFormWrapper({ safeImages, initialService = null }) {
  const router = useRouter();
  const isEdit = Boolean(initialService?.id);

  const [title, setTitle] = useState(initialService?.title || "");
  const [shortDescription, setShortDescription] = useState(
    initialService?.shortdescription || ""
  );
  const [selectedImage, setSelectedImage] = useState(
    initialService?.imageId
      ? {
          _id: initialService.imageId._id || initialService.imageId.id,
          url: initialService.imageId.url,
          filename: initialService.imageId.filename || "Featured image",
        }
      : null
  );
  const [selectedIcon, setSelectedIcon] = useState(
    initialService?.iconId
      ? {
          _id: initialService.iconId._id || initialService.iconId.id,
          url: initialService.iconId.url,
          filename: initialService.iconId.filename || "Service icon",
        }
      : null
  );
  const [editorContent, setEditorContent] = useState(
    initialService?.longDescription || ""
  );
  const [saving, setSaving] = useState(false);
  const editorRef = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("shortdescription", shortDescription);
    formData.append("iconId", selectedIcon?._id || "");
    formData.append("imageId", selectedImage?._id || "");
    formData.append("longDescription", editorContent);

    const res = isEdit
      ? await updateService(initialService.id, formData)
      : await postServices(formData);

    setSaving(false);

    if (res?.success) {
      toast.success(res.msg);
      if (isEdit) {
        router.push("/dashboard/services/view-services");
        router.refresh();
      } else {
        setTitle("");
        setShortDescription("");
        setSelectedImage(null);
        setSelectedIcon(null);
        setEditorContent("");
        editorRef.current?.commands.clearContent();
      }
    } else if (res?.errors) {
      res.errors.forEach((err) => {
        toast.error(typeof err === "string" ? err : err.message);
      });
    } else {
      toast.error(res?.error || res?.msg || "Failed to save service");
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href="/dashboard/services/view-services"
          className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--primary)]"
          style={{ color: "var(--muted-foreground)" }}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Services
        </Link>
      </div>

      <div className="panel overflow-hidden p-0">
        <div
          className="border-b px-6 py-5"
          style={{ borderColor: "var(--border)" }}
        >
          <span className="label-mono">
            {isEdit ? "Edit Service" : "New Service"}
          </span>
          <h1
            className="mt-1 font-sans text-2xl font-semibold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            {isEdit ? `Edit: ${initialService.title}` : "Add New Service"}
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Services appear on the home page and `/services`.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          <div className="space-y-2">
            <label htmlFor="service-title" className="label-mono block">
              Service Title *
            </label>
            <input
              id="service-title"
              name="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Custom Web & AI Engineering"
              required
              className="field-line"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <div className="label-mono flex items-center gap-1.5">
                <Layers className="size-3.5" aria-hidden="true" />
                <span>Service Icon *</span>
              </div>
              <IconUploaderButton
                safeImages={safeImages}
                selectedIcon={selectedIcon}
                setSelectedIcon={setSelectedIcon}
              />
            </div>

            <div className="space-y-2">
              <div className="label-mono flex items-center gap-1.5">
                <ImageIcon className="size-3.5" aria-hidden="true" />
                <span>Featured Image *</span>
              </div>
              <FileUploaderButton
                safeImages={safeImages}
                selectedImage={selectedImage}
                setSelectedImage={setSelectedImage}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="service-short-desc"
              className="label-mono flex items-center gap-1.5"
            >
              <FileText className="size-3.5" aria-hidden="true" />
              <span>Short Description *</span>
            </label>
            <textarea
              id="service-short-desc"
              name="shortdescription"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Brief summary displayed on service cards"
              rows={3}
              required
              className="field-line"
            />
          </div>

          <div className="space-y-2">
            <span className="label-mono block">Long Description *</span>
            <TiptapEditor
              initialContent={initialService?.longDescription || ""}
              onContentChange={setEditorContent}
              editorRef={editorRef}
            />
          </div>

          <div
            className="flex items-center justify-between gap-4 border-t pt-5"
            style={{ borderColor: "var(--border)" }}
          >
            <Link
              href="/dashboard/services/view-services"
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
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="size-4" aria-hidden="true" />
                  {isEdit ? "Update Service" : "Save Service"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
