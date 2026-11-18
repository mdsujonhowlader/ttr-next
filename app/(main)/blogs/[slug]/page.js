import { getBlogBySlug } from "@/actions/BlogAction";
import SingleBlogContent from "@/components/blog/SingleBlogContent";
import { sanitizeRichHtml } from "@/lib/sanitize";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import LoadingFullApp from "../../loading";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog || blog.error) return { title: "Blog Not Found - The Tech Resolver" };
  return {
    title: `${blog.title} - The Tech Resolver`,
    description: blog.blogshortdesc,
  };
}

export default async function BlogPage({ params }) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog || blog.error) {
    return (
      <section className="site-container py-24">
        <div className="panel max-w-xl">
          <span className="label-mono">404 / Article</span>
          <h1 className="section-title mt-4">Article not found</h1>
          <p className="section-subtitle">
            This article may have moved or is no longer available.
          </p>
          <Link href="/blogs" className="btn-ghost mt-8">
            <ArrowLeft className="size-3.5" />
            All articles
          </Link>
        </div>
      </section>
    );
  }

  const plainBlog = {
    ...blog,
    _id: undefined,
    safeHtml: sanitizeRichHtml(blog.bloglongDescription),
    imageId: blog.imageId
      ? {
          id: blog.imageId._id.toString(),
          url: blog.imageId.url,
        }
      : null,
  };

  return (
    <Suspense fallback={<LoadingFullApp />}>
      <SingleBlogContent blog={plainBlog} />
    </Suspense>
  );
}
