"use server";

import { failed, unauthorized } from "@/lib/action-result";
import { isAdmin } from "@/lib/auth";
import connectMongo from "@/lib/mongoose";
import { isValidId } from "@/lib/validate-id";
import SubscriberModel from "@/model/subscriber";
import { newsletterSchema } from "@/validation/validationSchema";
import { revalidatePath } from "next/cache";

export async function subscribeNewsletter(formData) {
  const validation = newsletterSchema.safeParse({
    email: formData.get("email"),
  });
  if (!validation.success) {
    return { success: false, error: "Please enter a valid email" };
  }

  const email = validation.data.email.trim().toLowerCase();
  try {
    await connectMongo();
    const result = await SubscriberModel.updateOne(
      { email },
      { $setOnInsert: { email, status: "active" } },
      { upsert: true }
    );
    if (result.upsertedCount > 0) {
      revalidatePath("/dashboard/subscribers");
      revalidatePath("/dashboard");
      return { success: true, message: "Subscribed successfully!" };
    }
    return { success: false, error: "This email is already subscribed" };
  } catch (err) {
    if (err?.code === 11000) {
      return { success: false, error: "This email is already subscribed" };
    }
    console.error("Newsletter subscribe error:", err);
    return { success: false, error: "Subscription failed. Please try again." };
  }
}

export async function getSubscribers() {
  if (!(await isAdmin())) return [];
  try {
    await connectMongo();
    const docs = await SubscriberModel.find({}).sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: d._id.toString(),
      email: d.email,
      status: d.status || "active",
      createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : "",
    }));
  } catch (error) {
    console.error("Failed to fetch subscribers:", error);
    return [];
  }
}

export async function deleteSubscriber(id) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(id)) return failed("Invalid subscriber id");

  try {
    await connectMongo();
    await SubscriberModel.findByIdAndDelete(id);
    revalidatePath("/dashboard/subscribers");
    revalidatePath("/dashboard");
    return { success: true, msg: "Subscriber removed" };
  } catch (error) {
    console.error("Delete subscriber failed:", error);
    return failed("Failed to remove subscriber");
  }
}
