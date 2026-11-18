import { ArrowLeft, ArrowUpRight, Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function SingleBlogContent({ blog }) {
  return (
    <>
      <section className="relative overflow-hidden border-b" style={{ borderColor: "var(--border)" }}>
        <div className="pixel-field hero-pixels pointer-events-none absolute inset-0 opacity-60" />
        <div className="site-container relative py-12 sm:py-16">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 font-mono text-xs transition-colors hover:text-[var(--primary)]"
            style={{ color: "var(--muted-foreground)" }}
          >
            <ArrowLeft className="size-3.5" />
            All articles
          </Link>

          <div className="mt-8 flex items-center gap-2">
            <span className="size-1.5" style={{ background: "var(--primary)" }} />
            <span className="label-mono">Article</span>
          </div>

          <h1
            className="mt-4 max-w-4xl font-sans text-[clamp(2rem,7vw,4rem)] leading-[1] font-semibold tracking-[-0.05em] text-balance"
            style={{ color: "var(--foreground)" }}
          >
            {blog.title}
          </h1>
          <p className="section-subtitle max-w-2xl">{blog.blogshortdesc}</p>

          {blog.createdAt ? (
            <p
              className="mt-6 flex items-center gap-2 font-mono text-xs"
              style={{ color: "var(--muted-foreground)" }}
            >
              <Calendar className="size-3.5" />
              {new Date(blog.createdAt).toLocaleDateString()}
            </p>
          ) : null}
        </div>
      </section>

      <section className="section-block">
        <div className="site-container grid gap-8 lg:grid-cols-[1fr_240px]">
          <div className="min-w-0">
            {blog?.imageId?.url ? (
              <div
                className="relative mb-8 aspect-[16/9] overflow-hidden border"
                style={{ borderColor: "var(--border)", background: "var(--muted)" }}
              >
                <Image
                  src={blog.imageId.url}
                  alt={blog.title}
                  fill
                  className="object-cover"
                />
              </div>
            ) : null}

            <div className="prose prose-sm max-w-none sm:prose-base">
              <div dangerouslySetInnerHTML={{ __html: blog.safeHtml || "" }} />
            </div>
          </div>

          <aside className="space-y-4">
            {blog.tags?.length > 0 ? (
              <div className="panel">
                <span className="label-mono">Topics</span>
                <div className="mt-4 flex flex-wrap gap-2">
                  {blog.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="border px-2.5 py-1 font-mono text-[11px]"
                      style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="panel">
              <span className="label-mono">Enjoying this?</span>
              <p
                className="mt-4 font-sans text-base font-medium"
                style={{ color: "var(--foreground)" }}
              >
                We write for people who build.
              </p>
              <Link href="/contacts" className="btn-brand mt-5 w-full">
                Say hello
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
