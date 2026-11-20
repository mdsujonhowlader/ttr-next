"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProjectFilters({
  categories,
  tags,
  resultCount,
  totalCount,
  onFilterChange,
}) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTag, setSelectedTag] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      onFilterChange({ search, category: selectedCategory, tag: selectedTag });
    }, 150);
    return () => clearTimeout(timeout);
  }, [search, selectedCategory, selectedTag, onFilterChange]);

  function clearFilters() {
    setSearch("");
    setSelectedCategory("all");
    setSelectedTag("");
  }

  const hasFilters = Boolean(search || selectedCategory !== "all" || selectedTag);

  return (
    <div
      className="space-y-5 rounded-2xl border p-5 sm:p-6"
      style={{
        borderColor: "var(--border)",
        background: "var(--card)",
        boxShadow: "var(--shadow-card)",
      }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
            style={{ color: "var(--muted-foreground)" }}
            aria-hidden="true"
          />
          <input
            type="text"
            role="searchbox"
            placeholder="Search projects, categories, or stack..."
            aria-label="Search projects"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="field-line py-2.5 pr-10 pl-10"
          />
          {search ? (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1 transition-colors hover:text-[var(--foreground)]"
              style={{ color: "var(--muted-foreground)" }}
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="flex items-center gap-3">
          <span
            className="font-mono text-xs tabular-nums"
            style={{ color: "var(--muted-foreground)" }}
          >
            Showing <strong style={{ color: "var(--foreground)" }}>{resultCount}</strong> of{" "}
            {totalCount}
          </span>
          {hasFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="btn-ghost min-h-8 px-3 py-1.5 text-xs"
            >
              Reset
            </button>
          ) : null}
        </div>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap items-center gap-2 border-t pt-4" style={{ borderColor: "var(--border)" }}>
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
          <SlidersHorizontal className="size-3.5" aria-hidden="true" />
          Category
        </span>

        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className="cursor-pointer rounded-full border px-3 py-1 font-sans text-xs font-medium transition-colors"
          style={{
            borderColor:
              selectedCategory === "all"
                ? "color-mix(in oklab, var(--primary) 50%, var(--border-strong))"
                : "var(--border-strong)",
            background:
              selectedCategory === "all"
                ? "color-mix(in oklab, var(--primary) 13%, var(--muted))"
                : "transparent",
            color:
              selectedCategory === "all"
                ? "var(--foreground)"
                : "var(--muted-foreground)",
          }}
        >
          All
        </button>

        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className="cursor-pointer rounded-full border px-3 py-1 font-sans text-xs font-medium transition-colors"
              style={{
                borderColor: active
                  ? "color-mix(in oklab, var(--primary) 50%, var(--border-strong))"
                  : "var(--border-strong)",
                background: active
                  ? "color-mix(in oklab, var(--primary) 13%, var(--muted))"
                  : "transparent",
                color: active ? "var(--foreground)" : "var(--muted-foreground)",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {tags.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5">
          {tags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(active ? "" : tag)}
                className="cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[0.7rem] transition-colors"
                style={{
                  borderColor: active ? "var(--primary)" : "var(--border)",
                  color: active ? "var(--primary)" : "var(--muted-foreground)",
                  background: active
                    ? "color-mix(in oklab, var(--primary) 10%, var(--muted))"
                    : "transparent",
                }}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
