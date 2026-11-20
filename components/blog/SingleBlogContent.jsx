import ReadingProgress from "@/components/site/ReadingProgress";
import SpotlightCard from "@/components/site/SpotlightCard";
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function formatDate(value) {
  if (!value) return "";
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(value));
  } catch {
    return "";
  }
}

function estimateReadMinutes(html = "") {
  const plain = html.replace(/<[^>]+>/g, " ").trim();
  const words = plain ? plain.split(/\s+/).length : 0;
  return Math.max(1, Math.round(words / 220));
}

export default function SingleBlogContent({ blog }) {
  const formattedDate = formatDate(blog.createdAt);
  const readMinutes = estimateReadMinutes(blog.safeHtml || blog.blogshortdesc);

  return (
    <>
      <ReadingProgress />

      <section
        className="relative isolate overflow-hidden border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div
          aria-hidden="true"
          className="studio-grid-bg pointer-events-none absolute inset-0 opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, color-mix(in oklab, var(--primary) 13%, transparent), transparent 70%)",
          }}
        />

        <div className="site-container relative py-14 sm:py-20">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 font-mono text-xs transition-colors hover:text-[var(--primary)]"
            style={{ color: "var(--muted-foreground)" }}
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            All field notes
          </Link>

          <div
            className="mt-8 inline-flex items-center gap-2 rounded-full border px-3 py-1"
            style={{
              borderColor: "var(--border-strong)",
              background: "color-mix(in oklab, var(--card) 80%, transparent)",
            }}
          >
            <span className="size-1.5 rounded-full" style={{ background: "var(--primary)" }} aria-hidden="true" />
            <span className="label-mono">Article</span>
          </div>

          <h1
            className="mt-5 max-w-4xl font-sans text-[clamp(2rem,1.4rem+2.8vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.04em] text-balance"
            style={{ color: "var(--foreground)" }}
          >
            {blog.title}
          </h1>
          <p className="section-subtitle max-w-[60ch]">{blog.blogshortdesc}</p>

          <div
            className="mt-6 flex flex-wrap items-center gap-5 font-mono text-xs"
            style={{ color: "var(--muted-foreground)" }}
          >
            {formattedDate ? (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-3.5" style={{ color: "var(--primary)" }} aria-hidden="true" />
                {formattedDate}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" style={{ color: "var(--primary)" }} aria-hidden="true" />
              {readMinutes} min read
            </span>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="site-container grid gap-10 md:grid-cols-[1fr_260px] md:items-start lg:gap-12">
          <article className="min-w-0">
            {blog?.imageId?.url ? (
              <div
                className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl border"
                style={{
                  borderColor: "var(--border-strong)",
                  background: "var(--muted)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <Image
                  src={blog.imageId.url}
                  alt={blog.title}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 768px) 100vw, 780px"
                  className="object-cover"
                />
              </div>
            ) : null}

            <div className="prose prose-base max-w-[68ch] sm:prose-lg">
              <div dangerouslySetInnerHTML={{ __html: blog.safeHtml || "" }} />
            </div>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-24">
            {blog.tags?.length > 0 ? (
              <SpotlightCard className="p-6">
                <span className="label-mono">Topics</span>
                <div className="mt-4 flex flex-wrap gap-2">
                  {blog.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="rounded-lg border px-2.5 py-1 font-mono text-xs"
                      style={{
                        borderColor: "var(--border)",
                        background: "var(--muted)",
                        color: "var(--foreground)",
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ) : null}

            <SpotlightCard className="p-6">
              <span className="label-mono">Building something?</span>
              <p
                className="mt-3 font-sans text-base font-semibold"
                style={{ color: "var(--foreground)" }}
              >
                We write for teams who ship.
              </p>
              <p className="mt-2 font-sans text-xs leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                Need a senior product squad to turn architecture into production?
              </p>
              <Link href="/contacts" className="btn-brand mt-5 w-full">
                Start a conversation
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </SpotlightCard>
          </aside>
        </div>
      </section>
    </>
  );
}
