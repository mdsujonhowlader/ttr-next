"use server";

import { failed, unauthorized } from "@/lib/action-result";
import { isAdmin } from "@/lib/auth";
import connectMongo from "@/lib/mongoose";
import { isValidId } from "@/lib/validate-id";
import Faq from "@/model/faq";
import { question as defaultFaqs } from "@/utils/question";
import { revalidatePath } from "next/cache";

function revalidateFaqs() {
  revalidatePath("/");
  revalidatePath("/dashboard/faqs");
}

export async function getFaqs() {
  try {
    await connectMongo();
    const docs = await Faq.find({}).sort({ order: 1, createdAt: 1 }).lean();
    return docs.map((d) => ({
      id: d._id.toString(),
      question: d.question,
      answer: d.answer,
      order: d.order || 0,
    }));
  } catch (error) {
    console.error("Failed to fetch FAQs:", error);
    return [];
  }
}

export async function seedDefaultFaqs() {
  if (!(await isAdmin())) return unauthorized();
  try {
    await connectMongo();
    const count = await Faq.countDocuments();
    if (count > 0) return failed("FAQs already exist");
    await Faq.insertMany(
      defaultFaqs.map((item, idx) => ({
        question: item.question,
        answer: item.answer,
        order: idx,
      }))
    );
    revalidateFaqs();
    return { success: true, msg: "Default FAQs imported" };
  } catch (error) {
    console.error("Seed FAQs failed:", error);
    return failed("Failed to import default FAQs");
  }
}

export async function saveFaq(payload) {
  if (!(await isAdmin())) return unauthorized();
  const data = {
    question: String(payload?.question || "").trim(),
    answer: String(payload?.answer || "").trim(),
    order: Number(payload?.order || 0),
  };

  if (!data.question || !data.answer) {
    return failed("Question and answer are required");
  }

  try {
    await connectMongo();
    if (payload?.id && isValidId(payload.id)) {
      await Faq.findByIdAndUpdate(payload.id, { $set: data });
      revalidateFaqs();
      return { success: true, msg: "FAQ updated" };
    }
    await Faq.create(data);
    revalidateFaqs();
    return { success: true, msg: "FAQ added" };
  } catch (error) {
    console.error("Save FAQ failed:", error);
    return failed("Failed to save FAQ");
  }
}

export async function deleteFaq(id) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(id)) return failed("Invalid FAQ id");
  try {
    await connectMongo();
    await Faq.findByIdAndDelete(id);
    revalidateFaqs();
    return { success: true, msg: "FAQ deleted" };
  } catch (error) {
    console.error("Delete FAQ failed:", error);
    return failed("Failed to delete FAQ");
  }
}
