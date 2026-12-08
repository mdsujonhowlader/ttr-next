"use client";

import { Calendar, ExternalLink, Filter, Pencil, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import DeleteBlogButton from "./DeleteBlogButton";

export default function BlogFilters({ initialBlogs = [] }) {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const allTags = useMemo(
    () => [...new Set(initialBlogs.flatMap((b) => b.tags || []))],
    [initialBlogs]
  );

  const blogs = useMemo(() => {
    let filtered = [...initialBlogs];

    if (search.trim()) {
      const s = search.trim().toLowerCase();
      filtered = filtered.filter(
        (b) =>
          b.title?.toLowerCase().includes(s) ||
          b.blogshortdesc?.toLowerCase().includes(s)
      );
    }

    if (selectedTag) {
      filtered = filtered.filter((b) => b.tags?.includes(selectedTag));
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
    } else if (sortBy === "az") {
      filtered.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
    } else if (sortBy === "za") {
      filtered.sort((a, b) => (b.title || "").localeCompare(a.title || ""));
    }

    return filtered;
  }, [search, selectedTag, sortBy, initialBlogs]);

  const hasFilters = Boolean(search.trim() || selectedTag);

  return (
    <div className="space-y-5">
      <search className="panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
            style={{ color: "var(--muted-foreground)" }}
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search blog posts"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="field-line pl-10"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className="btn-ghost px-3.5 py-2.5 text-xs"
          >
            <Filter className="size-3.5" aria-hidden="true" />
            <span>Tags</span>
          </button>
          <select
            aria-label="Sort blogs"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="field-line w-auto min-w-36"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="az">Title A–Z</option>
            <option value="za">Title Z–A</option>
          </select>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedTag("");
              }}
              className="btn-ghost px-3 py-2.5 text-xs"
              style={{ color: "var(--field-dim)" }}
            >
              <X className="size-3.5" aria-hidden="true" />
              Clear
            </button>
          )}
        </div>
      </search>

      {showFilters && allTags.length > 0 && (
        <div className="panel flex flex-wrap items-center gap-2 p-4">
          <button
            type="button"
            onClick={() => setSelectedTag("")}
            className="cursor-pointer rounded-full border px-3 py-1 font-mono text-xs transition-colors"
            style={{
              borderColor: !selectedTag ? "var(--primary)" : "var(--border)",
              background: !selectedTag
                ? "color-mix(in oklab, var(--primary) 15%, transparent)"
                : "transparent",
              color: !selectedTag ? "var(--primary)" : "var(--muted-foreground)",
            }}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(selectedTag === tag ? "" : tag)}
              className="cursor-pointer rounded-full border px-3 py-1 font-mono text-xs transition-colors"
              style={{
                borderColor:
                  selectedTag === tag ? "var(--primary)" : "var(--border)",
                background:
                  selectedTag === tag
                    ? "color-mix(in oklab, var(--primary) 15%, transparent)"
                    : "transparent",
                color:
                  selectedTag === tag
                    ? "var(--primary)"
                    : "var(--muted-foreground)",
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {blogs.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => {
            const blogId = blog.id || blog._id;
            return (
              <article
                key={blogId}
                className="panel flex flex-col overflow-hidden p-0"
              >
                <div
                  className="relative h-44 border-b"
                  style={{
                    background: "var(--muted)",
                    borderColor: "var(--border)",
                  }}
                >
                  {blog.imageId?.url ? (
                    <Image
                      src={blog.imageId.url}
                      alt={blog.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div
                      className="flex h-full items-center justify-center text-xs"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      No thumbnail
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div
                    className="mb-2 flex items-center gap-1.5 font-mono text-[11px]"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    <Calendar className="size-3" aria-hidden="true" />
                    <span>
                      {blog.createdAt
                        ? new Date(blog.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })
                        : "Draft"}
                    </span>
                  </div>
                  <h2
                    className="line-clamp-1 font-sans text-base font-semibold"
                    style={{ color: "var(--foreground)" }}
                  >
                    {blog.title}
                  </h2>
                  <p
                    className="mt-1.5 mb-3 line-clamp-2 flex-1 text-sm"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {blog.blogshortdesc}
                  </p>
                  {blog.tags?.length > 0 && (
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {blog.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
                          style={{
                            borderColor: "var(--border)",
                            color: "var(--muted-foreground)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/dashboard/blogs/edit-blog/${blogId}`}
                      className="btn-brand flex-1 py-2 text-xs"
                    >
                      <Pencil className="size-3.5" aria-hidden="true" />
                      Edit
                    </Link>
                    <Link
                      href={`/blogs/${blog.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost px-3 py-2 text-xs"
                      title="View on public site"
                    >
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </Link>
                    <DeleteBlogButton id={blogId} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="panel py-12 text-center">
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            No matching blog posts.
          </p>
        </div>
      )}
    </div>
  );
}
