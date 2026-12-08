import { getBlogs } from "@/actions/BlogAction";
import { Newspaper, Plus } from "lucide-react";
import Link from "next/link";
import BlogFilters from "./_components/BlogFilters";

export default async function BlogsPage() {
  const blogs = await getBlogs();

  return (
    <section className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="label-mono">Core CMS</span>
          <h1
            className="mt-1 font-sans text-2xl font-semibold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            Blogs ({blogs.length})
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Publish, edit, and organize engineering articles.
          </p>
        </div>
        <Link
          href="/dashboard/blogs/create-blog"
          className="btn-brand px-4 py-2.5 text-sm"
        >
          <Plus className="size-4" aria-hidden="true" />
          Create Blog
        </Link>
      </div>

      {blogs.length > 0 ? (
        <BlogFilters initialBlogs={blogs} />
      ) : (
        <div className="panel flex flex-col items-center justify-center py-16 text-center">
          <Newspaper
            className="mb-3 size-10"
            style={{ color: "var(--muted-foreground)" }}
            aria-hidden="true"
          />
          <h2
            className="font-sans text-base font-semibold"
            style={{ color: "var(--foreground)" }}
          >
            No blog posts yet
          </h2>
          <p className="mt-1 mb-5 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Write your first article to publish on `/blogs`.
          </p>
          <Link
            href="/dashboard/blogs/create-blog"
            className="btn-brand px-4 py-2.5 text-sm"
          >
            <Plus className="size-4" aria-hidden="true" />
            Create Blog
          </Link>
        </div>
      )}
    </section>
  );
}
