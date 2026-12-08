"use server";

import { failed, unauthorized } from "@/lib/action-result";
import { isAdmin } from "@/lib/auth";
import connectMongo from "@/lib/mongoose";
import { isValidId } from "@/lib/validate-id";
import ProductCategory from "@/model/product";
import defaultProducts from "@/utils/ourproducts";
import { generateSlug } from "@/utils/slugUtils";
import { revalidatePath } from "next/cache";

function revalidateProducts() {
  revalidatePath("/");
  revalidatePath("/dashboard/products");
}

export async function getProductCategories() {
  try {
    await connectMongo();
    const docs = await ProductCategory.find({})
      .sort({ order: 1, createdAt: 1 })
      .lean();
    if (!docs.length) return [];
    return docs.map((doc) => ({
      id: doc.slug,
      _id: doc._id.toString(),
      slug: doc.slug,
      name: doc.name,
      tagline: doc.tagline || "",
      order: doc.order || 0,
      contents: (doc.contents || []).map((c) => ({
        id: c._id.toString(),
        contentName: c.contentName,
        description: c.description,
        src: c.src || "",
        tags: c.tags || [],
      })),
    }));
  } catch (error) {
    console.error("Failed to fetch product categories:", error);
    return [];
  }
}

export async function seedDefaultProducts() {
  if (!(await isAdmin())) return unauthorized();
  try {
    await connectMongo();
    const count = await ProductCategory.countDocuments();
    if (count > 0) return failed("Product categories already exist");

    await ProductCategory.insertMany(
      defaultProducts.map((group, idx) => ({
        slug: group.id,
        name: group.name,
        tagline: group.tagline || "",
        order: idx,
        contents: (group.contents || []).map((c) => ({
          contentName: c.contentName,
          description: c.description,
          src: c.src || "",
          tags: c.tags || [],
        })),
      }))
    );
    revalidateProducts();
    return { success: true, msg: "Default product showcase imported" };
  } catch (error) {
    console.error("Seed products failed:", error);
    return failed("Failed to import default products");
  }
}

export async function saveProductCategory(payload) {
  if (!(await isAdmin())) return unauthorized();
  const name = String(payload?.name || "").trim();
  if (!name) return failed("Category name is required");
  const slug = generateSlug(String(payload?.slug || name));
  const tagline = String(payload?.tagline || "").trim();
  const order = Number(payload?.order || 0);

  try {
    await connectMongo();
    if (payload?._id && isValidId(payload._id)) {
      await ProductCategory.findByIdAndUpdate(payload._id, {
        $set: { name, slug, tagline, order },
      });
      revalidateProducts();
      return { success: true, msg: "Category updated" };
    }
    const exists = await ProductCategory.findOne({ slug }).lean();
    if (exists) return failed("A category with this slug already exists");
    await ProductCategory.create({ name, slug, tagline, order, contents: [] });
    revalidateProducts();
    return { success: true, msg: "Category created" };
  } catch (error) {
    console.error("Save product category failed:", error);
    return failed("Failed to save category");
  }
}

export async function deleteProductCategory(id) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(id)) return failed("Invalid category id");
  try {
    await connectMongo();
    await ProductCategory.findByIdAndDelete(id);
    revalidateProducts();
    return { success: true, msg: "Category deleted" };
  } catch (error) {
    console.error("Delete product category failed:", error);
    return failed("Failed to delete category");
  }
}

export async function saveProductItem(categoryId, item) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(categoryId)) return failed("Invalid category id");

  const contentName = String(item?.contentName || "").trim();
  const description = String(item?.description || "").trim();
  const src = String(item?.src || "").trim();
  const tags = Array.isArray(item?.tags)
    ? item.tags.map((t) => String(t).trim()).filter(Boolean)
    : String(item?.tags || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

  if (!contentName || !description) {
    return failed("Product name and description are required");
  }

  try {
    await connectMongo();
    if (item?.id && isValidId(item.id)) {
      await ProductCategory.updateOne(
        { _id: categoryId, "contents._id": item.id },
        {
          $set: {
            "contents.$.contentName": contentName,
            "contents.$.description": description,
            "contents.$.src": src,
            "contents.$.tags": tags,
          },
        }
      );
      revalidateProducts();
      return { success: true, msg: "Product updated" };
    }

    await ProductCategory.findByIdAndUpdate(categoryId, {
      $push: { contents: { contentName, description, src, tags } },
    });
    revalidateProducts();
    return { success: true, msg: "Product added" };
  } catch (error) {
    console.error("Save product item failed:", error);
    return failed("Failed to save product");
  }
}

export async function deleteProductItem(categoryId, itemId) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(categoryId) || !isValidId(itemId)) return failed("Invalid id");
  try {
    await connectMongo();
    await ProductCategory.findByIdAndUpdate(categoryId, {
      $pull: { contents: { _id: itemId } },
    });
    revalidateProducts();
    return { success: true, msg: "Product removed" };
  } catch (error) {
    console.error("Delete product item failed:", error);
    return failed("Failed to remove product");
  }
}
