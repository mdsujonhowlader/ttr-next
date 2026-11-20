"use client";

import { ArrowUpRight, BookOpen, Calendar, Clock, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import SpotlightCard from "@/components/site/SpotlightCard";

function formatDate(value) {
  if (!value) return "";
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(value));
  } catch {
    return "";
  }
}

function estimateReadMinutes(text = "") {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return Math.max(3, Math.round(words / 45));
}

function BlogCoverFallback({ title, tag }) {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center"
      style={{
        background:
          "radial-gradient(85% 85% at 50% 15%, color-mix(in oklab, var(--field-crest) 18%, transparent), transparent 72%), var(--muted)",
      }}
    >
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none absolute inset-0 opacity-70"
      />
      <span
        className="relative flex size-12 items-center justify-center rounded-2xl border"
        style={{
          borderColor: "var(--border-strong)",
          background: "var(--card)",
          color: "var(--field-crest)",
          boxShadow: "var(--shadow-card)",
        }}
      >
        <BookOpen className="size-5" aria-hidden="true" />
      </span>
      <p
        className="relative mt-3 max-w-[26ch] line-clamp-1 font-mono text-xs font-medium"
        style={{ color: "var(--foreground)" }}
      >
        {title}
      </p>
      <p className="label-mono relative mt-1">{tag || "Engineering Dispatch"}</p>
    </div>
  );
}

function AuthorBadge() {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <span
        aria-hidden="true"
        className="flex size-7 shrink-0 items-center justify-center rounded-full border font-mono text-[0.62rem] font-semibold"
        style={{
          borderColor: "color-mix(in oklab, var(--primary) 45%, var(--border-strong))",
          background: "color-mix(in oklab, var(--primary) 14%, var(--muted))",
          color: "var(--primary)",
        }}
      >
        TR
      </span>
      <div className="min-w-0">
        <p
          className="truncate font-sans text-xs font-medium"
          style={{ color: "var(--foreground)" }}
        >
          TTR Engineering
        </p>
      </div>
    </div>
  );
}

export default function BlogCard({ blog, featured = false, index = 1 }) {
  const [imgFailed, setImgFailed] = useState(false);
  const formattedDate = formatDate(blog.createdAt);
  const readMin = estimateReadMinutes(blog?.blogshortdesc);
  const hasImage = Boolean(blog?.imageId?.url && !imgFailed);
  const number = String(index).padStart(2, "0");

  if (featured) {
    return (
      <div className="studio-card-container">
        <SpotlightCard
          as="article"
          tilt
          className="blog-card-featured-grid group grid overflow-hidden md:grid-cols-[1.15fr_1fr]"
        >
          {/* Left: Framed Editorial Cover Stage */}
          <div
            className="relative flex flex-col justify-between border-b p-3.5 sm:p-4 md:border-r md:border-b-0"
            style={{
              borderColor: "var(--border)",
              background:
                "radial-gradient(85% 75% at 50% 0%, color-mix(in oklab, var(--primary) 14%, transparent), transparent 75%), color-mix(in oklab, var(--muted) 65%, var(--card))",
            }}
          >
            <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.65rem] font-medium uppercase tracking-wider"
                style={{
                  borderColor:
                    "color-mix(in oklab, var(--primary) 45%, var(--border-strong))",
                  background:
                    "color-mix(in oklab, var(--primary) 14%, var(--card))",
                  color: "var(--primary)",
                }}
              >
                <Sparkles className="size-3" aria-hidden="true" />
                Featured Dispatch
              </span>

              <span
                className="inline-flex items-center gap-1.5 font-mono text-[0.68rem]"
                style={{ color: "var(--muted-foreground)" }}
              >
                <Clock className="size-3" style={{ color: "var(--primary)" }} aria-hidden="true" />
                {readMin} min read
              </span>
            </div>

            <div
              className="relative aspect-[16/10] w-full flex-1 overflow-hidden rounded-xl border md:min-h-[280px]"
              style={{
                borderColor: "var(--border-strong)",
                background: "var(--card)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              {hasImage ? (
                <Image
                  src={blog.imageId.url}
                  alt={blog.title}
                  fill
                  priority
                  fetchPriority="high"
                  onError={() => setImgFailed(true)}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <BlogCoverFallback
                  title={blog.title}
                  tag={blog.tags?.[0]}
                />
              )}
            </div>
          </div>

          {/* Right: Editorial Lead Content */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-9">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {blog.tags?.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="rounded-md border px-2.5 py-0.5 font-mono text-[0.68rem]"
                      style={{
                        borderColor: "var(--border-strong)",
                        background: "var(--muted)",
                        color: "var(--foreground)",
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {formattedDate ? (
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-xs"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    <Calendar className="size-3.5" style={{ color: "var(--primary)" }} aria-hidden="true" />
                    {formattedDate}
                  </span>
                ) : null}
              </div>

              <h2
                className="mt-5 font-sans text-2xl leading-snug font-semibold tracking-tight text-balance transition-colors duration-200 group-hover:text-[var(--primary)] sm:text-3xl"
                style={{ color: "var(--foreground)" }}
              >
                <Link href={`/blogs/${blog.slug}`} className="card-link">
                  {blog.title}
                </Link>
              </h2>

              <p
                className="mt-3.5 line-clamp-3 font-sans text-sm leading-relaxed text-pretty sm:text-base"
                style={{ color: "var(--muted-foreground)" }}
              >
                {blog?.blogshortdesc}
              </p>
            </div>

            <footer
              className="mt-8 flex items-center justify-between gap-4 border-t pt-5"
              style={{ borderColor: "var(--border)" }}
            >
              <AuthorBadge />

              <span
                aria-hidden="true"
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium transition-all duration-300 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-[var(--primary-foreground)]"
                style={{
                  borderColor: "var(--border-strong)",
                  color: "var(--primary)",
                }}
              >
                Read article
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </footer>
          </div>
        </SpotlightCard>
      </div>
    );
  }

  return (
    <div className="studio-card-container h-full">
      <SpotlightCard
        as="article"
        tilt
        className="group flex h-full flex-col justify-between"
      >
        {/* Framed Editorial Cover Stage */}
        <div
          className="relative border-b p-3 pb-3"
          style={{
            borderColor: "var(--border)",
            background:
              "radial-gradient(85% 70% at 50% 0%, color-mix(in oklab, var(--field-crest) 12%, transparent), transparent 75%), color-mix(in oklab, var(--muted) 65%, var(--card))",
          }}
        >
          {/* Editorial issue bar */}
          <div className="mb-2 flex items-center justify-between gap-2 px-1 font-mono text-[0.65rem]">
            <span className="uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
              Dispatch /{number}
            </span>
            <span
              className="inline-flex items-center gap-1"
              style={{ color: "var(--muted-foreground)" }}
            >
              <Clock className="size-3" style={{ color: "var(--primary)" }} aria-hidden="true" />
              {readMin} min read
            </span>
          </div>

          <div
            className="relative aspect-[16/10] overflow-hidden rounded-xl border"
            style={{
              borderColor: "var(--border-strong)",
              background: "var(--card)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            {hasImage ? (
              <Image
                src={blog.imageId.url}
                alt={blog.title}
                fill
                onError={() => setImgFailed(true)}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <BlogCoverFallback
                title={blog.title}
                tag={blog.tags?.[0]}
              />
            )}

            {blog.tags?.length > 0 ? (
              <div className="absolute bottom-2.5 left-2.5 flex flex-wrap gap-1.5">
                {blog.tags.slice(0, 2).map((tag, idx) => (
                  <span
                    key={idx}
                    className="rounded-full border px-2.5 py-0.5 font-mono text-[0.64rem] backdrop-blur-md"
                    style={{
                      borderColor: "var(--border-strong)",
                      background:
                        "color-mix(in oklab, var(--background) 82%, transparent)",
                      color: "var(--primary)",
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {/* Content Region */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          {formattedDate ? (
            <div
              className="flex items-center gap-1.5 font-mono text-[0.7rem]"
              style={{ color: "var(--muted-foreground)" }}
            >
              <Calendar
                className="size-3"
                style={{ color: "var(--primary)" }}
                aria-hidden="true"
              />
              <span>{formattedDate}</span>
            </div>
          ) : null}

          <h2
            className="mt-2.5 font-sans text-lg leading-snug font-semibold tracking-tight text-balance transition-colors duration-200 group-hover:text-[var(--primary)] sm:text-xl"
            style={{ color: "var(--foreground)" }}
          >
            <Link href={`/blogs/${blog.slug}`} className="card-link">
              {blog.title}
            </Link>
          </h2>

          <p
            className="mt-2.5 line-clamp-2 flex-1 font-sans text-sm leading-relaxed text-pretty"
            style={{ color: "var(--muted-foreground)" }}
          >
            {blog?.blogshortdesc}
          </p>

          <footer
            className="mt-6 flex items-center justify-between gap-3 border-t pt-4"
            style={{ borderColor: "var(--border)" }}
          >
            <AuthorBadge />

            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-[var(--primary-foreground)]"
              style={{
                borderColor: "var(--border-strong)",
                color: "var(--primary)",
              }}
            >
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </footer>
        </div>
      </SpotlightCard>
    </div>
  );
}
