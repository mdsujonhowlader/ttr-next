import { ArrowUpRight, Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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

export default function BlogCard({ blog, featured = false }) {
  const formattedDate = formatDate(blog.createdAt);

  if (featured) {
    return (
      <Link
        href={`/blogs/${blog.slug}`}
        className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{ outlineColor: "var(--ring)" }}
      >
        <SpotlightCard as="article" className="grid overflow-hidden md:grid-cols-[1.15fr_1fr]">
          <div
            className="relative aspect-[16/10] overflow-hidden border-b md:aspect-auto md:min-h-[300px] md:border-r md:border-b-0"
            style={{ borderColor: "var(--border)", background: "var(--muted)" }}
          >
            {blog?.imageId?.url ? (
              <Image
                src={blog.imageId.url}
                alt={blog.title}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            ) : null}
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-9">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider"
                  style={{
                    borderColor: "color-mix(in oklab, var(--primary) 40%, var(--border-strong))",
                    background: "color-mix(in oklab, var(--primary) 12%, transparent)",
                    color: "var(--primary)",
                  }}
                >
                  Featured
                </span>
                {blog.tags?.slice(0, 2).map((tag, index) => (
                  <span
                    key={index}
                    className="rounded-md border px-2 py-0.5 font-mono text-[0.68rem]"
                    style={{
                      borderColor: "var(--border)",
                      background: "var(--muted)",
                      color: "var(--muted-foreground)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h2
                className="mt-5 font-sans text-2xl leading-snug font-semibold tracking-tight text-balance transition-colors group-hover:text-[var(--primary)] sm:text-3xl"
                style={{ color: "var(--foreground)" }}
              >
                {blog.title}
              </h2>

              <p
                className="mt-3 line-clamp-3 font-sans text-sm leading-relaxed text-pretty sm:text-base"
                style={{ color: "var(--muted-foreground)" }}
              >
                {blog?.blogshortdesc}
              </p>
            </div>

            <div
              className="mt-8 flex items-center justify-between gap-4 border-t pt-5"
              style={{ borderColor: "var(--border)" }}
            >
              {formattedDate ? (
                <span
                  className="inline-flex items-center gap-1.5 font-mono text-xs"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  <Calendar className="size-3.5" aria-hidden="true" />
                  {formattedDate}
                </span>
              ) : (
                <span />
              )}
              <span
                className="inline-flex items-center gap-1.5 font-sans text-sm font-medium"
                style={{ color: "var(--primary)" }}
              >
                Read article
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
        </SpotlightCard>
      </Link>
    );
  }

  return (
    <Link
      href={`/blogs/${blog.slug}`}
      className="group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{ outlineColor: "var(--ring)" }}
    >
      <SpotlightCard as="article" className="flex h-full flex-col">
        <div
          className="relative aspect-[16/10] overflow-hidden border-b"
          style={{ borderColor: "var(--border)", background: "var(--muted)" }}
        >
          {blog?.imageId?.url ? (
            <Image
              src={blog.imageId.url}
              alt={blog.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : null}

          {blog.tags?.length > 0 ? (
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
              {blog.tags.slice(0, 2).map((tag, index) => (
                <span
                  key={index}
                  className="rounded-full border px-2.5 py-0.5 font-mono text-[0.65rem] backdrop-blur-md"
                  style={{
                    borderColor: "var(--border-strong)",
                    background: "color-mix(in oklab, var(--background) 80%, transparent)",
                    color: "var(--primary)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h2
            className="font-sans text-lg leading-snug font-semibold tracking-tight text-balance transition-colors group-hover:text-[var(--primary)]"
            style={{ color: "var(--foreground)" }}
          >
            {blog.title}
          </h2>
          <p
            className="mt-2.5 line-clamp-2 flex-1 font-sans text-sm leading-relaxed text-pretty"
            style={{ color: "var(--muted-foreground)" }}
          >
            {blog?.blogshortdesc}
          </p>

          <div
            className="mt-6 flex items-center justify-between gap-3 border-t pt-4"
            style={{ borderColor: "var(--border)" }}
          >
            {formattedDate ? (
              <span
                className="flex items-center gap-1.5 font-mono text-xs"
                style={{ color: "var(--muted-foreground)" }}
              >
                <Calendar className="size-3.5" aria-hidden="true" />
                {formattedDate}
              </span>
            ) : (
              <span />
            )}
            <ArrowUpRight
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ color: "var(--primary)" }}
              aria-hidden="true"
            />
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}
