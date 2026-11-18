"use server";

import connectMongo from "@/lib/mongoose";
import SubscriberModel from "@/model/subscriber";
import { newsletterSchema } from "@/validation/validationSchema";

export async function subscribeNewsletter(formData) {
  const validation = newsletterSchema.safeParse({ email: formData.get("email") });
  if (!validation.success) {
    return { success: false, error: "Please enter a valid email" };
  }

  const email = validation.data.email.trim().toLowerCase();
  try {
    await connectMongo();
    const result = await SubscriberModel.updateOne(
      { email },
      { $setOnInsert: { email } },
      { upsert: true }
    );
    if (result.upsertedCount > 0) {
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
