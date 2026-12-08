"use server";
import connectMongo from "@/lib/mongoose";
import imageModel from "@/model/image";
import { v2 as cloudinary } from "cloudinary";
import { revalidatePath, unstable_noStore } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { unauthorized, failed } from "@/lib/action-result";
import { isValidId } from "@/lib/validate-id";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
  "image/svg+xml",
]);

export async function uploadImages(formData) {
  if (!(await isAdmin())) return unauthorized();

  const file = formData.get("image");
  if (!file || typeof file === "string") return failed("No file uploaded");
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return failed(
      "Only JPEG, PNG, WebP, GIF, AVIF, or SVG images are allowed"
    );
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return failed("Image must be smaller than 5 MB");
  }

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { folder: "my_uploads", resource_type: "image" },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        )
        .end(buffer);
    });

    await connectMongo();
    const created = await imageModel.create({
      filename: file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120),
      url: uploadResult.secure_url,
      public_id: uploadResult.public_id,
      format: uploadResult.format || "",
      bytes: uploadResult.bytes || file.size || 0,
      width: uploadResult.width || 0,
      height: uploadResult.height || 0,
    });

    revalidatePath("/dashboard/upload-files");
    revalidatePath("/dashboard");
    return {
      success: true,
      url: uploadResult.secure_url,
      image: {
        _id: created._id.toString(),
        filename: created.filename,
        url: created.url,
        format: created.format,
        bytes: created.bytes,
        width: created.width,
        height: created.height,
        createdAt: created.createdAt?.toISOString() || new Date().toISOString(),
      },
    };
  } catch (e) {
    console.error("Upload Error:", e);
    return failed("File upload failed");
  }
}

export async function getImages() {
  if (!(await isAdmin())) return [];
  unstable_noStore();

  try {
    await connectMongo();
    const images = await imageModel
      .find({}, "_id filename url format bytes width height createdAt")
      .sort({ createdAt: -1 })
      .lean();
    return images.map((img) => ({
      _id: img._id.toString(),
      filename: img.filename || "image",
      url: img.url,
      format: img.format || "",
      bytes: img.bytes || 0,
      width: img.width || 0,
      height: img.height || 0,
      createdAt: img.createdAt ? new Date(img.createdAt).toISOString() : "",
    }));
  } catch (e) {
    console.error("Failed to load images:", e);
    return [];
  }
}

export async function deleteImageAction(imageId) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(imageId)) return failed("Invalid image id");

  try {
    await connectMongo();
    const image = await imageModel.findByIdAndDelete(imageId);
    if (!image) return failed("Image not found");

    // DB first: if Cloudinary cleanup fails we do not leave a dangling record.
    await cloudinary.uploader.destroy(image.public_id);
    revalidatePath("/dashboard/upload-files");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (err) {
    console.error("Delete failed:", err);
    return failed("Delete failed");
  }
}
