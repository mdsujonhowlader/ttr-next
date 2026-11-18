import { PenTool } from "lucide-react";

import BlogCard from "./BlogCard";

export default function BlogList({ blogs }) {
  if (!blogs?.length) {
    return (
      <div className="panel py-20 text-center">
        <PenTool className="mx-auto size-7" style={{ color: "var(--muted-foreground)" }} />
        <h3
          className="mt-4 font-sans text-sm font-medium"
          style={{ color: "var(--foreground)" }}
        >
          No blogs yet
        </h3>
        <p className="font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
          Check back soon for our latest articles.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
}
