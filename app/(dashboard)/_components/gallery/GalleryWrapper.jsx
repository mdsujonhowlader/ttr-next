"use client";

import { getImages } from "@/actions/galleryAction";
import { Grid3X3, LayoutGrid, Search } from "lucide-react";
import { useMemo, useState } from "react";
import Gallery from "./Gallery";
import UploadButton from "./UploadButton";

export default function GalleryWrapper({ initialImages = [] }) {
  const [images, setImages] = useState(initialImages);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");

  async function refreshImages() {
    const fetchedImages = await getImages();
    setImages(fetchedImages || []);
  }

  const filteredImages = useMemo(() => {
    let filtered = [...images];

    if (search.trim()) {
      const s = search.trim().toLowerCase();
      filtered = filtered.filter((img) =>
        img.filename?.toLowerCase().includes(s)
      );
    }

    if (sortBy === "newest") {
      filtered.sort(
        (a, b) =>
          (new Date(b.createdAt).getTime() || 0) -
          (new Date(a.createdAt).getTime() || 0)
      );
    } else if (sortBy === "oldest") {
      filtered.sort(
        (a, b) =>
          (new Date(a.createdAt).getTime() || 0) -
          (new Date(b.createdAt).getTime() || 0)
      );
    } else if (sortBy === "name") {
      filtered.sort((a, b) =>
        (a.filename || "").localeCompare(b.filename || "")
      );
    } else if (sortBy === "size") {
      filtered.sort((a, b) => (b.bytes || 0) - (a.bytes || 0));
    }

    return filtered;
  }, [images, search, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="label-mono">Media & Assets</span>
          <h1
            className="mt-1 font-sans text-2xl font-semibold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            Media Library
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
            {images.length} file{images.length !== 1 ? "s" : ""} stored in Cloudinary
          </p>
        </div>
        <UploadButton onUploadSuccess={refreshImages} />
      </div>

      <search className="panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
            style={{ color: "var(--muted-foreground)" }}
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search uploaded files"
            placeholder="Search files by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="field-line pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <select
            aria-label="Sort files"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="field-line w-auto min-w-36"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name">Name A–Z</option>
            <option value="size">File size</option>
          </select>
          <div
            className="flex overflow-hidden rounded-lg border"
            style={{ borderColor: "var(--border-strong)" }}
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              className="flex size-11 cursor-pointer items-center justify-center transition-colors"
              style={{
                background:
                  viewMode === "grid" ? "var(--primary)" : "var(--card)",
                color:
                  viewMode === "grid"
                    ? "var(--primary-foreground)"
                    : "var(--muted-foreground)",
              }}
            >
              <Grid3X3 className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("masonry")}
              aria-label="Masonry view"
              aria-pressed={viewMode === "masonry"}
              className="flex size-11 cursor-pointer items-center justify-center transition-colors"
              style={{
                background:
                  viewMode === "masonry" ? "var(--primary)" : "var(--card)",
                color:
                  viewMode === "masonry"
                    ? "var(--primary-foreground)"
                    : "var(--muted-foreground)",
              }}
            >
              <LayoutGrid className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </search>

      <Gallery
        images={filteredImages}
        viewMode={viewMode}
        onRefresh={refreshImages}
      />
    </div>
  );
}
