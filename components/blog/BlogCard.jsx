import { ArrowUpRight, Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function BlogCard({ blog }) {
  return (
    <Link
      href={`/blogs/${blog.slug}`}
      className="group flex h-full flex-col border transition-colors"
      style={{ borderColor: "var(--border)" }}
    >
      <div
        className="relative aspect-[16/10] overflow-hidden"
        style={{ background: "var(--muted)" }}
      >
        {blog?.imageId?.url ? (
          <Image
            src={blog.imageId.url}
            alt={blog.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : null}

        {blog.tags?.length > 0 ? (
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {blog.tags.slice(0, 2).map((tag, index) => (
              <span
                key={index}
                className="border px-2 py-1 font-mono text-[10px]"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--background)",
                  color: "var(--primary)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h2
          className="font-sans text-base leading-snug font-semibold tracking-tight transition-colors group-hover:text-[var(--primary)]"
          style={{ color: "var(--foreground)" }}
        >
          {blog.title}
        </h2>
        <p
          className="mt-2 line-clamp-2 font-mono text-[11px] leading-5"
          style={{ color: "var(--muted-foreground)" }}
        >
          {blog?.blogshortdesc}
        </p>

        <div
          className="mt-auto flex items-center justify-between gap-3 border-t pt-4"
          style={{ borderColor: "var(--border)" }}
        >
          {blog.createdAt ? (
            <span
              className="flex items-center gap-1.5 font-mono text-[10px]"
              style={{ color: "var(--muted-foreground)" }}
            >
              <Calendar className="size-3" />
              {new Date(blog.createdAt).toLocaleDateString()}
            </span>
          ) : (
            <span />
          )}
          <ArrowUpRight
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            style={{ color: "var(--primary)" }}
          />
        </div>
      </div>
    </Link>
  );
}
