import { PenTool } from "lucide-react";

import BlogCard from "./BlogCard";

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

  if (blogs.length === 1) {
    return <BlogCard blog={blogs[0]} featured />;
  }

  const [lead, ...rest] = blogs;

  return (
    <div className="space-y-6">
      <BlogCard blog={lead} featured />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
}
