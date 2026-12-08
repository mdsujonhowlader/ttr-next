"use client";

import { createBlog, updateBlog } from "@/actions/BlogAction";
import { generateSlug } from "@/utils/slugUtils";
import { ArrowLeft, Loader2, Save, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import toast from "react-hot-toast";
import TiptapEditor from "../rich-text-editor/TiptapEditor";
import ThumbnailUpload from "./ThumbnailUploaderButton";

const MAX_TAGS = 3;

export default function BlogFormClient({ safeImages, initialBlog = null }) {
  const router = useRouter();
  const isEdit = Boolean(initialBlog?.id);

  const [title, setTitle] = useState(initialBlog?.title || "");
  const [slug, setSlug] = useState(initialBlog?.slug || "");
  const [isSlugEdited, setIsSlugEdited] = useState(isEdit);
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState(initialBlog?.tags || []);
  const [shortDesc, setShortDesc] = useState(initialBlog?.blogshortdesc || "");
  const [editorContentBlog, setEditorContentBlog] = useState(
    initialBlog?.bloglongDescription || ""
  );
  const [selectedImage, setSelectedImage] = useState(
    initialBlog?.imageId
      ? {
          _id: initialBlog.imageId._id || initialBlog.imageId.id,
          url: initialBlog.imageId.url,
          filename: initialBlog.imageId.filename || "Blog thumbnail",
        }
      : null
  );
  const [saving, setSaving] = useState(false);
  const editorRef = useRef(null);

  const handleTitleChange = (e) => {
    const value = e.target.value;
    setTitle(value);
    if (!isSlugEdited) {
      setSlug(generateSlug(value));
    }
  };

  const handleTagKeyDown = (e) => {
    if ((e.key === "Enter" || e.key === ",") && tagInput.trim()) {
      e.preventDefault();
      if (tags.length >= MAX_TAGS) {
        toast.error(`You can add up to ${MAX_TAGS} tags.`);
        return;
      }
      const newTag = tagInput.trim().replace(/,/g, "");
      if (newTag && !tags.includes(newTag)) {
        setTags([...tags, newTag]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("slug", slug);
    formData.append("tags", JSON.stringify(tags));
    formData.append("imageId", selectedImage?._id || "");
    formData.append("blogshortdesc", shortDesc);
    formData.append("bloglongDescription", editorContentBlog);

    const res = isEdit
      ? await updateBlog(initialBlog.id, formData)
      : await createBlog(formData);

    setSaving(false);

    if (res?.success) {
      toast.success(res.msg);
      if (isEdit) {
        router.push("/dashboard/blogs/view-blogs");
        router.refresh();
      } else {
        setTitle("");
        setSlug("");
        setIsSlugEdited(false);
        setTags([]);
        setShortDesc("");
        setSelectedImage(null);
        setEditorContentBlog("");
        editorRef.current?.commands.clearContent();
      }
    } else if (res?.errors) {
      res.errors.forEach((err) => {
        toast.error(typeof err === "string" ? err : err.message);
      });
    } else {
      toast.error(res?.error || res?.msg || "Failed to save blog");
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href="/dashboard/blogs/view-blogs"
          className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--primary)]"
          style={{ color: "var(--muted-foreground)" }}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Blogs
        </Link>
      </div>

      <div className="panel overflow-hidden p-0">
        <div
          className="border-b px-6 py-5"
          style={{ borderColor: "var(--border)" }}
        >
          <span className="label-mono">
            {isEdit ? "Edit Article" : "New Article"}
          </span>
          <h1
            className="mt-1 font-sans text-2xl font-semibold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            {isEdit ? `Edit: ${initialBlog.title}` : "Create Blog Post"}
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="blog-title" className="label-mono block">
                Blog Title *
              </label>
              <input
                id="blog-title"
                name="title"
                value={title}
                type="text"
                onChange={handleTitleChange}
                placeholder="Article title"
                required
                className="field-line"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="blog-slug" className="label-mono block">
                URL Slug *
              </label>
              <input
                id="blog-slug"
                name="slug"
                value={slug}
                onChange={(e) => {
                  setSlug(e.target.value);
                  setIsSlugEdited(true);
                }}
                type="text"
                placeholder="article-url-slug"
                required
                className="field-line font-mono text-xs"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="blog-tags" className="label-mono block">
              Tags ({tags.length}/{MAX_TAGS})
            </label>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pb-1">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs"
                    style={{
                      borderColor:
                        "color-mix(in oklab, var(--primary) 35%, transparent)",
                      background:
                        "color-mix(in oklab, var(--primary) 14%, transparent)",
                      color: "var(--primary)",
                    }}
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      aria-label={`Remove tag ${tag}`}
                      className="cursor-pointer opacity-75 hover:opacity-100"
                    >
                      <X className="size-3" aria-hidden="true" />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <input
              id="blog-tags"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              disabled={tags.length >= MAX_TAGS}
              type="text"
              placeholder={
                tags.length >= MAX_TAGS
                  ? "Maximum 3 tags reached"
                  : "Type a tag and press Enter or comma"
              }
              className="field-line disabled:opacity-60"
            />
          </div>

          <ThumbnailUpload
            safeImages={safeImages}
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
          />

          <div className="space-y-2">
            <label htmlFor="blog-short-desc" className="label-mono block">
              Short Description *
            </label>
            <textarea
              id="blog-short-desc"
              name="blogshortdesc"
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
              placeholder="Concise summary for blog cards and previews"
              rows={3}
              required
              className="field-line"
            />
          </div>

          <div className="space-y-2">
            <span className="label-mono block">Article Content *</span>
            <TiptapEditor
              initialContent={initialBlog?.bloglongDescription || ""}
              onContentChange={setEditorContentBlog}
              editorRef={editorRef}
            />
          </div>

          <div
            className="flex items-center justify-between gap-4 border-t pt-5"
            style={{ borderColor: "var(--border)" }}
          >
            <Link
              href="/dashboard/blogs/view-blogs"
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
                  {isEdit ? "Update Blog" : "Publish Blog"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
