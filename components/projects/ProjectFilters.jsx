"use client";

import { Search, X, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProjectFilters({ categories, tags, onFilterChange }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTag, setSelectedTag] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      onFilterChange({ search, category: selectedCategory, tag: selectedTag });
    }, 200);
    return () => clearTimeout(timeout);
  }, [search, selectedCategory, selectedTag, onFilterChange]);

  function clearFilters() {
    setSearch("");
    setSelectedCategory("all");
    setSelectedTag("");
  }

  const hasFilters = search || selectedCategory !== "all" || selectedTag;

  return (
    <div className="space-y-6">
      <div className="relative max-w-md">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
          style={{ color: "var(--muted-foreground)" }}
        />
        <input
          type="text"
          placeholder="Search projects..."
          aria-label="Search projects"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="field-line pr-10"
        />
        {search ? (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-3 -translate-y-1/2"
            style={{ color: "var(--muted-foreground)" }}
          >
            <X className="size-4" />
          </button>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            className="size-3.5"
            style={{ color: "var(--muted-foreground)" }}
          />
          <select
            aria-label="Filter by category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="field-line w-auto py-2"
          >
            <option value="all">All categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {tags.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(selectedTag === tag ? "" : tag)}
                className="border px-2.5 py-1.5 font-mono text-[11px] transition-colors"
                style={{
                  borderColor: selectedTag === tag ? "var(--primary)" : "var(--border)",
                  color: selectedTag === tag ? "var(--primary)" : "var(--muted-foreground)",
                  background: selectedTag === tag ? "var(--muted)" : "transparent",
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        ) : null}

        {hasFilters ? (
          <button
            type="button"
            onClick={clearFilters}
            className="btn-ghost ml-auto py-1.5 text-xs"
          >
            Clear
          </button>
        ) : null}
      </div>
    </div>
  );
}
