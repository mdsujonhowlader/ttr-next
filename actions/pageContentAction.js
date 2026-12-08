"use server";

import { failed, unauthorized } from "@/lib/action-result";
import { isAdmin } from "@/lib/auth";
import connectMongo from "@/lib/mongoose";
import { mergePageContent } from "@/lib/page-content-defaults";
import PageContent from "@/model/pageContent";
import { revalidatePath } from "next/cache";

const ALLOWED_SECTIONS = new Set(["home", "about", "digitalMarketing"]);

export async function getPageContent(section) {
  if (!ALLOWED_SECTIONS.has(section)) return {};
  try {
    await connectMongo();
    const doc = await PageContent.findOne({ key: section }).lean();
    return mergePageContent(section, doc?.data);
  } catch (error) {
    console.error(`Failed to fetch page content (${section}):`, error);
    return mergePageContent(section, null);
  }
}

export async function getAllPageContent() {
  const [home, about, digitalMarketing] = await Promise.all([
    getPageContent("home"),
    getPageContent("about"),
    getPageContent("digitalMarketing"),
  ]);
  return { home, about, digitalMarketing };
}

export async function updatePageContent(section, data) {
  if (!(await isAdmin())) return unauthorized();
  if (!ALLOWED_SECTIONS.has(section)) return failed("Invalid page section");
  if (!data || typeof data !== "object") return failed("Invalid content data");

  try {
    await connectMongo();
    await PageContent.findOneAndUpdate(
      { key: section },
      { $set: { key: section, data } },
      { upsert: true, new: true }
    );

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/digitalmarketing");
    revalidatePath("/dashboard/site-content");
    return { success: true, msg: "Page content updated successfully" };
  } catch (error) {
    console.error(`Failed to update page content (${section}):`, error);
    return failed("Failed to update page content");
  }
}
