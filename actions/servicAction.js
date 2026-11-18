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

export async function postServices(formData) {
  if (!(await isAdmin())) return unauthorized();

  const data = {
    title: formData.get("title"),
    iconId: formData.get("iconId"),
    imageId: formData.get("imageId"),
    shortdescription: formData.get("shortdescription"),
    longDescription: formData.get("longDescription"),
  };

  const validation = serviceSchema.safeParse(data);
  if (!validation.success) {
    const errors = validation?.error?.issues.map((issue) => ({
      path: issue.path,
      message: issue.message,
    }));

    return { success: false, errors };
  }
  try {
    await connectMongo();

    await serviceModel.create(validation.data);
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/dashboard/services/view-services");
    return { success: true, msg: "Services Created Successfully" };
  } catch (err) {
    console.error("Failed to create service:", err);
    return failed("Failed to create service");
  }
}

export async function getServices() {
  try {
    await connectMongo();

    const servicedata = await serviceModel
      .find({}, "_id title iconId shortdescription")
      .populate("iconId", "url")
      .lean();

    return replaceMongoIdInArray(servicedata);
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function getServicesById(id) {
  if (!isValidId(id)) return null;
  try {
    await connectMongo();
    const service = await serviceModel
      .findById(id)
      .populate("iconId", "url")
      .populate("imageId", "url")
      .lean();
    return service ? replaceMongoIdInObject(service) : null;
  } catch (error) {
    console.error(error);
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
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/dashboard/services/view-services");
    return { success: true, msg: "Service deleted successfully" };
  } catch (error) {
    console.error("Failed to delete service:", error);
    return failed("Delete failed");
  }
}
