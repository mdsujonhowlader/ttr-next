import { getBlogById } from "@/actions/BlogAction";
import { getImages } from "@/actions/galleryAction";
import BlogFormClient from "@/app/(dashboard)/_components/blogs/BlogFormClient";
import { notFound } from "next/navigation";

export default async function EditBlogPage({ params }) {
  const { id } = await params;
  const [blog, images] = await Promise.all([getBlogById(id), getImages()]);

  if (!blog) {
    notFound();
  }

  return <BlogFormClient safeImages={images} initialBlog={blog} />;
}
