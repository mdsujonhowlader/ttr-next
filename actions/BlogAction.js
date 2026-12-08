"use server";
import connectMongo from "@/lib/mongoose";
import blogModel from "@/model/blogs";
import imageModel from "@/model/image";
import {
  replaceMongoIdInArray,
  replaceMongoIdInObject,
} from "@/utils/data-utils";
import { blogSchema } from "@/validation/validationSchema";
import { generateSlug } from "@/utils/slugUtils";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { unauthorized, failed } from "@/lib/action-result";
import { isValidId } from "@/lib/validate-id";
import { sanitizeRichHtml } from "@/lib/sanitize";

function revalidateBlogPaths(slugs = []) {
  revalidatePath("/");
  revalidatePath("/blogs");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/blogs/view-blogs");
  for (const slug of slugs) {
    if (slug) revalidatePath(`/blogs/${slug}`);
  }
}

function parseTags(raw) {
  try {
    const parsed = JSON.parse(raw || "[]");
    if (!Array.isArray(parsed) || !parsed.every((t) => typeof t === "string")) {
      return null;
    }
    return parsed.map((t) => t.trim()).filter(Boolean);
  } catch {
    return null;
  }
}

export async function createBlog(formData) {
  if (!(await isAdmin())) return unauthorized();

  const tags = parseTags(formData.get("tags"));
  if (!tags) return failed("Invalid tags format");

  const imageId = formData.get("imageId");
  if (!isValidId(imageId)) return failed("Please select a valid blog thumbnail");

  const rawSlug = String(formData.get("slug") || formData.get("title") || "");
  const data = {
    title: formData.get("title"),
    imageId,
    slug: generateSlug(rawSlug),
    blogshortdesc: formData.get("blogshortdesc"),
    bloglongDescription: sanitizeRichHtml(
      String(formData.get("bloglongDescription") || "")
    ),
    tags,
  };

  const validation = blogSchema.safeParse(data);
  if (!validation.success) {
    const errors = validation.error.issues.map((issue) => ({
      path: issue.path,
      message: issue.message,
    }));
    return { success: false, errors };
  }

  try {
    await connectMongo();
    const existing = await blogModel.findOne({ slug: validation.data.slug }).lean();
    if (existing) {
      return failed("A blog post with this slug already exists");
    }

    await blogModel.create(validation.data);
    revalidateBlogPaths([validation.data.slug]);
    return { success: true, msg: "Blog created successfully" };
  } catch (err) {
    console.error("Blog create failed:", err);
    return failed("Failed to create blog");
  }
}

export async function updateBlog(id, formData) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(id)) return failed("Invalid blog id");

  const tags = parseTags(formData.get("tags"));
  if (!tags) return failed("Invalid tags format");

  const imageId = formData.get("imageId");
  if (!isValidId(imageId)) return failed("Please select a valid blog thumbnail");

  const rawSlug = String(formData.get("slug") || formData.get("title") || "");
  const data = {
    title: formData.get("title"),
    imageId,
    slug: generateSlug(rawSlug),
    blogshortdesc: formData.get("blogshortdesc"),
    bloglongDescription: sanitizeRichHtml(
      String(formData.get("bloglongDescription") || "")
    ),
    tags,
  };

  const validation = blogSchema.safeParse(data);
  if (!validation.success) {
    const errors = validation.error.issues.map((issue) => ({
      path: issue.path,
      message: issue.message,
    }));
    return { success: false, errors };
  }

  try {
    await connectMongo();
    const duplicate = await blogModel
      .findOne({ slug: validation.data.slug, _id: { $ne: id } })
      .lean();
    if (duplicate) {
      return failed("Another blog post already uses this slug");
    }

    const previous = await blogModel.findById(id).lean();
    if (!previous) return failed("Blog not found");

    await blogModel.findByIdAndUpdate(id, { $set: validation.data });
    revalidateBlogPaths([previous.slug, validation.data.slug]);
    return { success: true, msg: "Blog updated successfully" };
  } catch (err) {
    console.error("Blog update failed:", err);
    return failed("Failed to update blog");
  }
}

export async function getBlogs() {
  try {
    await connectMongo();

    const blogData = await blogModel
      .find({})
      .select([
        "_id",
        "title",
        "slug",
        "imageId",
        "tags",
        "blogshortdesc",
        "createdAt",
      ])
      .populate({
        path: "imageId",
        select: "url filename",
        model: imageModel,
      })
      .sort({ createdAt: -1 })
      .lean();
    return replaceMongoIdInArray(blogData);
  } catch (error) {
    console.error("Failed to fetch blogs:", error);
    return [];
  }
}

export async function getBlogById(id) {
  if (!isValidId(id)) return null;
  try {
    await connectMongo();
    const blogData = await blogModel
      .findById(id)
      .populate({
        path: "imageId",
        select: "url filename",
        model: imageModel,
      })
      .lean();
    return blogData ? replaceMongoIdInObject(blogData) : null;
  } catch (error) {
    console.error("Failed to fetch blog by id:", error);
    return null;
  }
}

function ensureBlogSlug(blog) {
  if (blog.slug) return blog.slug;
  const id = blog._id?.toString();
  const suffix = id ? id.slice(-6) : Math.random().toString(36).slice(2, 8);
  return generateSlug(blog.title || "blog") + "-" + suffix;
}

export async function getBlogBySlug(slug) {
  try {
    await connectMongo();

    const blogData = await blogModel
      .findOne({ slug })
      .populate({
        path: "imageId",
        select: "url",
        model: imageModel,
      })
      .lean();

    if (blogData) {
      return replaceMongoIdInObject(blogData);
    }

    const allBlogs = await blogModel
      .find({})
      .populate({
        path: "imageId",
        select: "url",
        model: imageModel,
      })
      .lean();

    for (const blog of allBlogs) {
      if (ensureBlogSlug(blog) === slug) {
        return replaceMongoIdInObject(blog);
      }
    }

    return { success: false, error: "Blog not found" };
  } catch (error) {
    console.error("MongoDB Error:", error);
    return failed("Something went wrong");
  }
}

export async function deleteBlogById(id) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(id)) return failed("Invalid blog id");

  try {
    await connectMongo();
    const deleted = await blogModel.findByIdAndDelete(id);
    if (!deleted) return failed("Blog not found");
    revalidateBlogPaths([deleted.slug]);
    return { success: true, msg: "Blog deleted successfully" };
  } catch (error) {
    console.error("MongoDB Error:", error);
    return failed("Delete failed");
  }
}
