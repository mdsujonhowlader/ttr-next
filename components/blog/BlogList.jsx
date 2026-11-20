import { PenTool } from "lucide-react";

import BlogCard from "./BlogCard";

function toPlainBlog(blog) {
  return {
    id: blog.id ? String(blog.id) : undefined,
    title: blog.title || "",
    slug: blog.slug || "",
    blogshortdesc: blog.blogshortdesc || "",
    tags: Array.isArray(blog.tags) ? blog.tags.map(String) : [],
    createdAt: blog.createdAt ? new Date(blog.createdAt).toISOString() : null,
    imageId: blog.imageId?.url ? { url: String(blog.imageId.url) } : null,
  };
}

export default function BlogList({ blogs }) {
  if (!blogs?.length) {
    return (
      <div className="panel py-20 text-center">
        <PenTool
          className="mx-auto size-8"
          style={{ color: "var(--muted-foreground)" }}
          aria-hidden="true"
        />
        <h3
          className="mt-4 font-sans text-base font-semibold"
          style={{ color: "var(--foreground)" }}
        >
          No articles published yet
        </h3>
        <p
          className="mt-1 font-sans text-sm"
          style={{ color: "var(--muted-foreground)" }}
        >
          Check back soon for engineering notes and case-study breakdowns.
        </p>
      </div>
    );
  }

  const plainBlogs = blogs.map(toPlainBlog);

  if (plainBlogs.length === 1) {
    return <BlogCard blog={plainBlogs[0]} featured index={1} />;
  }

  const [lead, ...rest] = plainBlogs;

  return (
    <div className="space-y-6">
      <BlogCard blog={lead} featured index={1} />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((blog, idx) => (
          <BlogCard key={blog.id || blog.slug || idx} blog={blog} index={idx + 2} />
        ))}
      </div>
    </div>
  );
}
