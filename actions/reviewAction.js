"use server";

import { failed, unauthorized } from "@/lib/action-result";
import { isAdmin } from "@/lib/auth";
import connectMongo from "@/lib/mongoose";
import { isValidId } from "@/lib/validate-id";
import Review from "@/model/review";
import { revalidatePath } from "next/cache";

const DEFAULT_REVIEWS = [
  {
    name: "John Anderson",
    designation: "CEO",
    company: "BrightWave Solutions",
    src: "/review/jhon.jpg",
    reviewDes:
      "Working with The Tech Resolver has been an outstanding experience. Their team is highly professional, communicates clearly, and consistently delivers ahead of schedule.",
    rating: 5,
    order: 0,
  },
  {
    name: "Maria Lopez",
    designation: "Marketing Director",
    company: "GreenLeaf Enterprises",
    src: "/review/icon.webp",
    reviewDes:
      "They engineered a modern, sub-second website that significantly elevated our online presence and conversion rate. Their ongoing support is genuinely best-in-class.",
    rating: 5,
    order: 1,
  },
  {
    name: "David Kim",
    designation: "CTO",
    company: "NextGen Innovations",
    src: "/review/david.jpg",
    reviewDes:
      "Prompt communication, architectural rigor, and reliability are what make The Tech Resolver stand out. The engineering quality exceeded every expectation.",
    rating: 5,
    order: 2,
  },
  {
    name: "Samantha Patel",
    designation: "Head of Digital",
    company: "UrbanX Corp",
    src: "/review/samanta.jpg",
    reviewDes:
      "Choosing them for our growth campaign and platform rebuild was the right decision. Delivered on time, within budget, and with measurable lift from week one.",
    rating: 5,
    order: 3,
  },
];

function revalidateReviews() {
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/dashboard/reviews");
}

export async function getReviews() {
  try {
    await connectMongo();
    const docs = await Review.find({}).sort({ order: 1, createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: d._id.toString(),
      name: d.name,
      designation: d.designation,
      company: d.company,
      src: d.src || "/review/icon.webp",
      reviewDes: d.reviewDes,
      rating: d.rating || 5,
      order: d.order || 0,
    }));
  } catch (error) {
    console.error("Failed to fetch reviews:", error);
    return [];
  }
}

export async function seedDefaultReviews() {
  if (!(await isAdmin())) return unauthorized();
  try {
    await connectMongo();
    const count = await Review.countDocuments();
    if (count > 0) return failed("Reviews already exist");
    await Review.insertMany(DEFAULT_REVIEWS);
    revalidateReviews();
    return { success: true, msg: "Default client reviews imported" };
  } catch (error) {
    console.error("Seed reviews failed:", error);
    return failed("Failed to import default reviews");
  }
}

export async function saveReview(payload) {
  if (!(await isAdmin())) return unauthorized();
  const data = {
    name: String(payload?.name || "").trim(),
    designation: String(payload?.designation || "").trim(),
    company: String(payload?.company || "").trim(),
    src: String(payload?.src || "").trim() || "/review/icon.webp",
    reviewDes: String(payload?.reviewDes || "").trim(),
    rating: Math.min(5, Math.max(1, Number(payload?.rating || 5))),
    order: Number(payload?.order || 0),
  };

  if (!data.name || !data.designation || !data.company || !data.reviewDes) {
    return failed("Name, role, company, and review text are required");
  }

  try {
    await connectMongo();
    if (payload?.id && isValidId(payload.id)) {
      await Review.findByIdAndUpdate(payload.id, { $set: data });
      revalidateReviews();
      return { success: true, msg: "Review updated" };
    }
    await Review.create(data);
    revalidateReviews();
    return { success: true, msg: "Review added" };
  } catch (error) {
    console.error("Save review failed:", error);
    return failed("Failed to save review");
  }
}

export async function deleteReview(id) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(id)) return failed("Invalid review id");
  try {
    await connectMongo();
    await Review.findByIdAndDelete(id);
    revalidateReviews();
    return { success: true, msg: "Review deleted" };
  } catch (error) {
    console.error("Delete review failed:", error);
    return failed("Failed to delete review");
  }
}
