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
]);

export async function uploadImages(formData) {
  if (!(await isAdmin())) return unauthorized();

  const file = formData.get("image");
  if (!file || typeof file === "string") return failed("No file uploaded");
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return failed("Only JPEG, PNG, WebP, GIF or AVIF images are allowed");
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return failed("Image must be smaller than 5 MB");
  }

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "my_uploads", resource_type: "image" }, (error, result) => {
          if (error) return reject(error);
          resolve(result);
        })
        .end(buffer);
    });

    await connectMongo();
    await imageModel.create({
      filename: file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120),
      url: uploadResult.secure_url,
      public_id: uploadResult.public_id,
    });

    revalidatePath("/dashboard/upload-files");
    return { success: true, url: uploadResult.secure_url };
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
    const images = await imageModel.find({}, "_id filename url").lean();
    return images.map((img) => ({
      _id: img._id.toString(),
      filename: img.filename,
      url: img.url,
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
    return { success: true };
  } catch (err) {
    console.error("Delete failed:", err);
    return failed("Delete failed");
  }
}
