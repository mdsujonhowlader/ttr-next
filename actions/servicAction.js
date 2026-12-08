"use server";
import connectMongo from "@/lib/mongoose";
import "@/model/image";
import serviceModel from "@/model/service";
import { replaceMongoIdInArray, replaceMongoIdInObject } from "@/utils/data-utils";
import { serviceSchema } from "@/validation/validationSchema";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { unauthorized, failed } from "@/lib/action-result";
import { isValidId } from "@/lib/validate-id";
import { sanitizeRichHtml } from "@/lib/sanitize";

function revalidateServicePaths(id) {
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/services/view-services");
  if (id) revalidatePath(`/services/${id}`);
}

export async function postServices(formData) {
  if (!(await isAdmin())) return unauthorized();

  const iconId = formData.get("iconId");
  const imageId = formData.get("imageId");
  if (!isValidId(iconId)) return failed("Please select a valid service icon");
  if (!isValidId(imageId)) return failed("Please select a valid featured image");

  const data = {
    title: formData.get("title"),
    iconId,
    imageId,
    shortdescription: formData.get("shortdescription"),
    longDescription: sanitizeRichHtml(String(formData.get("longDescription") || "")),
  };

  const validation = serviceSchema.safeParse(data);
  if (!validation.success) {
    const errors = validation.error.issues.map((issue) => ({
      path: issue.path,
      message: issue.message,
    }));
    return { success: false, errors };
  }

  try {
    await connectMongo();
    await serviceModel.create(validation.data);
    revalidateServicePaths();
    return { success: true, msg: "Service created successfully" };
  } catch (err) {
    console.error("Failed to create service:", err);
    return failed("Failed to create service");
  }
}

export async function updateService(id, formData) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(id)) return failed("Invalid service id");

  const iconId = formData.get("iconId");
  const imageId = formData.get("imageId");
  if (!isValidId(iconId)) return failed("Please select a valid service icon");
  if (!isValidId(imageId)) return failed("Please select a valid featured image");

  const data = {
    title: formData.get("title"),
    iconId,
    imageId,
    shortdescription: formData.get("shortdescription"),
    longDescription: sanitizeRichHtml(String(formData.get("longDescription") || "")),
  };

  const validation = serviceSchema.safeParse(data);
  if (!validation.success) {
    const errors = validation.error.issues.map((issue) => ({
      path: issue.path,
      message: issue.message,
    }));
    return { success: false, errors };
  }

  try {
    await connectMongo();
    const updated = await serviceModel.findByIdAndUpdate(
      id,
      { $set: validation.data },
      { new: true }
    );
    if (!updated) return failed("Service not found");
    revalidateServicePaths(id);
    return { success: true, msg: "Service updated successfully" };
  } catch (err) {
    console.error("Failed to update service:", err);
    return failed("Failed to update service");
  }
}

export async function getServices() {
  try {
    await connectMongo();

    const servicedata = await serviceModel
      .find({}, "_id title iconId imageId shortdescription")
      .populate("iconId", "url filename")
      .populate("imageId", "url filename")
      .sort({ createdAt: -1 })
      .lean();

    return replaceMongoIdInArray(servicedata);
  } catch (error) {
    console.error("Failed to fetch services:", error);
    return [];
  }
}

export async function getServicesById(id) {
  if (!isValidId(id)) return null;
  try {
    await connectMongo();
    const service = await serviceModel
      .findById(id)
      .populate("iconId", "url filename")
      .populate("imageId", "url filename")
      .lean();
    return service ? replaceMongoIdInObject(service) : null;
  } catch (error) {
    console.error("Failed to fetch service by id:", error);
    return null;
  }
}

export async function deleteService(id) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(id)) return failed("Invalid service id");

  try {
    await connectMongo();
    const deleted = await serviceModel.findByIdAndDelete(id);
    if (!deleted) return failed("Service not found");
    revalidateServicePaths(id);
    return { success: true, msg: "Service deleted successfully" };
  } catch (error) {
    console.error("Failed to delete service:", error);
    return failed("Delete failed");
  }
}
