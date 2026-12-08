"use client";

import { deleteImageAction } from "@/actions/galleryAction";
import { Check, Copy, ExternalLink, ImageIcon, Loader2, Trash2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import toast from "react-hot-toast";

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "—";
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    sizes.length - 1
  );
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
}

export default function Gallery({ images, viewMode = "grid", onRefresh }) {
  const [copiedId, setCopiedId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  function copyUrl(url, id) {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    toast.success("URL copied to clipboard");
    setTimeout(() => setCopiedId(null), 2000);
  }

  async function handleDelete(id) {
    if (!confirm("Delete this image from Cloudinary and the library?")) return;
    setDeletingId(id);
    try {
      const res = await deleteImageAction(id);
      if (!res?.success) {
        toast.error(res?.error || res?.msg || "Failed to delete file");
      } else {
        toast.success("File deleted successfully");
        if (onRefresh) await onRefresh();
      }
    } catch {
      toast.error("Failed to delete file");
    } finally {
      setDeletingId(null);
    }
  }

  if (!images || images.length === 0) {
    return (
      <div className="panel flex flex-col items-center justify-center py-16 text-center">
        <div
          className="mb-4 flex size-14 items-center justify-center rounded-2xl border"
          style={{
            borderColor: "var(--border-strong)",
            background: "var(--muted)",
            color: "var(--muted-foreground)",
          }}
        >
          <ImageIcon className="size-6" aria-hidden="true" />
        </div>
        <h2
          className="font-sans text-base font-semibold"
          style={{ color: "var(--foreground)" }}
        >
          No files found
        </h2>
        <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Upload images to use them across services, projects, blogs, and settings.
        </p>
      </div>
    );
  }

  const renderActions = (image) => (
    <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/60 opacity-0 backdrop-blur-[2px] transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
      <button
        type="button"
        onClick={() => copyUrl(image.url, image._id)}
        aria-label={`Copy URL for ${image.filename}`}
        className="flex size-9 cursor-pointer items-center justify-center rounded-lg bg-white/15 text-white transition-colors hover:bg-white/25"
      >
        {copiedId === image._id ? (
          <Check className="size-4 text-emerald-400" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
      </button>
      <a
        href={image.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${image.filename} in new tab`}
        className="flex size-9 items-center justify-center rounded-lg bg-white/15 text-white transition-colors hover:bg-white/25"
      >
        <ExternalLink className="size-4" aria-hidden="true" />
      </a>
      <button
        type="button"
        onClick={() => handleDelete(image._id)}
        disabled={deletingId === image._id}
        aria-label={`Delete ${image.filename}`}
        className="flex size-9 cursor-pointer items-center justify-center rounded-lg bg-rose-500/85 text-white transition-colors hover:bg-rose-600 disabled:opacity-50"
      >
        {deletingId === image._id ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Trash2 className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );

  if (viewMode === "masonry") {
    return (
      <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3 xl:columns-4">
        {images.map((image) => (
          <div
            key={image._id}
            className="group break-inside-avoid overflow-hidden rounded-xl border transition-colors"
            style={{
              background: "var(--card)",
              borderColor: "var(--border)",
            }}
          >
            <div className="relative" style={{ background: "var(--muted)" }}>
              <Image
                src={image.url}
                alt={image.filename}
                width={400}
                height={300}
                className="h-auto w-full object-cover"
              />
              {renderActions(image)}
            </div>
            <div className="p-3">
              <p
                className="truncate text-sm font-medium"
                style={{ color: "var(--foreground)" }}
              >
                {image.filename}
              </p>
              <div
                className="mt-1.5 flex items-center justify-between font-mono text-[11px]"
                style={{ color: "var(--muted-foreground)" }}
              >
                <span>{image.format ? image.format.toUpperCase() : "IMG"}</span>
                <span>{formatBytes(image.bytes)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {images.map((image) => (
        <div
          key={image._id}
          className="group overflow-hidden rounded-xl border transition-colors"
          style={{
            background: "var(--card)",
            borderColor: "var(--border)",
          }}
        >
          <div
            className="relative aspect-square"
            style={{ background: "var(--muted)" }}
          >
            <Image
              src={image.url}
              alt={image.filename}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover"
            />
            {renderActions(image)}
          </div>
          <div className="p-3">
            <p
              className="truncate text-sm font-medium"
              style={{ color: "var(--foreground)" }}
            >
              {image.filename}
            </p>
            <div
              className="mt-1 flex items-center justify-between font-mono text-[11px]"
              style={{ color: "var(--muted-foreground)" }}
            >
              <span>{image.format ? image.format.toUpperCase() : "IMG"}</span>
              <span>{formatBytes(image.bytes)}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
