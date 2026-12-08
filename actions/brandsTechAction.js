"use server";

import { failed, unauthorized } from "@/lib/action-result";
import { isAdmin } from "@/lib/auth";
import connectMongo from "@/lib/mongoose";
import { isValidId } from "@/lib/validate-id";
import companyModel from "@/model/company";
import TechStack from "@/model/techStack";
import defaultTech from "@/utils/languageandtools";
import { revalidatePath } from "next/cache";

const DEFAULT_COMPANIES = [
  { name: "GMG", logo: "/company/gmg.png", url: "", order: 0 },
  { name: "Omnigo", logo: "/company/omnigo.png", url: "", order: 1 },
  { name: "SmarterServices", logo: "/company/smarterservices.png", url: "", order: 2 },
];

function revalidateBrands() {
  revalidatePath("/");
  revalidatePath("/dashboard/brands");
}

export async function getCompanies() {
  try {
    await connectMongo();
    const docs = await companyModel.find({}).sort({ order: 1, createdAt: 1 }).lean();
    return docs.map((d) => ({
      id: d._id.toString(),
      name: d.name || "Partner",
      logo: d.logo,
      url: d.url || "",
      order: d.order || 0,
    }));
  } catch (error) {
    console.error("Failed to fetch companies:", error);
    return [];
  }
}

export async function seedDefaultCompanies() {
  if (!(await isAdmin())) return unauthorized();
  try {
    await connectMongo();
    const count = await companyModel.countDocuments();
    if (count > 0) return failed("Partner logos already exist");
    await companyModel.insertMany(DEFAULT_COMPANIES);
    revalidateBrands();
    return { success: true, msg: "Default partner logos imported" };
  } catch (error) {
    console.error("Seed companies failed:", error);
    return failed("Failed to import default partner logos");
  }
}

export async function saveCompany(payload) {
  if (!(await isAdmin())) return unauthorized();
  const data = {
    name: String(payload?.name || "").trim() || "Partner",
    logo: String(payload?.logo || "").trim(),
    url: String(payload?.url || "").trim(),
    order: Number(payload?.order || 0),
  };
  if (!data.logo) return failed("Logo image URL is required");

  try {
    await connectMongo();
    if (payload?.id && isValidId(payload.id)) {
      await companyModel.findByIdAndUpdate(payload.id, { $set: data });
      revalidateBrands();
      return { success: true, msg: "Partner logo updated" };
    }
    await companyModel.create(data);
    revalidateBrands();
    return { success: true, msg: "Partner logo added" };
  } catch (error) {
    console.error("Save company failed:", error);
    return failed("Failed to save partner logo");
  }
}

export async function deleteCompany(id) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(id)) return failed("Invalid company id");
  try {
    await connectMongo();
    await companyModel.findByIdAndDelete(id);
    revalidateBrands();
    return { success: true, msg: "Partner logo deleted" };
  } catch (error) {
    console.error("Delete company failed:", error);
    return failed("Failed to delete partner logo");
  }
}

export async function getTechStack() {
  try {
    await connectMongo();
    const docs = await TechStack.find({}).sort({ order: 1, createdAt: 1 }).lean();
    return docs.map((d) => ({
      id: d._id.toString(),
      name: d.name,
      category: d.category,
      invertDark: Boolean(d.invertDark),
      order: d.order || 0,
      imageSrc: {
        light: d.lightLogo,
        dark: d.darkLogo || d.lightLogo,
      },
    }));
  } catch (error) {
    console.error("Failed to fetch tech stack:", error);
    return [];
  }
}

export async function seedDefaultTechStack() {
  if (!(await isAdmin())) return unauthorized();
  try {
    await connectMongo();
    const count = await TechStack.countDocuments();
    if (count > 0) return failed("Tech stack items already exist");
    await TechStack.insertMany(
      defaultTech.map((item, idx) => ({
        name: item.name,
        category: item.category || "Frontend",
        lightLogo: item.imageSrc?.light || "",
        darkLogo: item.imageSrc?.dark || item.imageSrc?.light || "",
        invertDark: Boolean(item.invertDark),
        order: idx,
      }))
    );
    revalidateBrands();
    return { success: true, msg: "Default tech stack imported" };
  } catch (error) {
    console.error("Seed tech stack failed:", error);
    return failed("Failed to import default tech stack");
  }
}

export async function saveTechStackItem(payload) {
  if (!(await isAdmin())) return unauthorized();
  const data = {
    name: String(payload?.name || "").trim(),
    category: ["Frontend", "Backend", "Data & Cloud"].includes(payload?.category)
      ? payload.category
      : "Frontend",
    lightLogo: String(payload?.lightLogo || "").trim(),
    darkLogo: String(payload?.darkLogo || "").trim(),
    invertDark: Boolean(payload?.invertDark),
    order: Number(payload?.order || 0),
  };
  if (!data.name || !data.lightLogo) {
    return failed("Tool name and icon URL are required");
  }

  try {
    await connectMongo();
    if (payload?.id && isValidId(payload.id)) {
      await TechStack.findByIdAndUpdate(payload.id, { $set: data });
      revalidateBrands();
      return { success: true, msg: "Tech stack item updated" };
    }
    await TechStack.create(data);
    revalidateBrands();
    return { success: true, msg: "Tech stack item added" };
  } catch (error) {
    console.error("Save tech stack failed:", error);
    return failed("Failed to save tech stack item");
  }
}

export async function deleteTechStackItem(id) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(id)) return failed("Invalid tech item id");
  try {
    await connectMongo();
    await TechStack.findByIdAndDelete(id);
    revalidateBrands();
    return { success: true, msg: "Tech stack item deleted" };
  } catch (error) {
    console.error("Delete tech stack failed:", error);
    return failed("Failed to delete tech stack item");
  }
}
