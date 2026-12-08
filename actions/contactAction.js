"use server";

import { failed, unauthorized } from "@/lib/action-result";
import { isAdmin } from "@/lib/auth";
import { sendAutoReply, sendContactNotification } from "@/lib/email";
import connectMongo from "@/lib/mongoose";
import { isValidId } from "@/lib/validate-id";
import ContactModel from "@/model/contact";
import { contactSchema } from "@/validation/validationSchema";
import { revalidatePath } from "next/cache";

const ALLOWED_STATUSES = new Set(["new", "read", "replied", "archived"]);

export async function submitContact(formData) {
  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  };

  const validation = contactSchema.safeParse(data);
  if (!validation.success) {
    const errors = {};
    for (const issue of validation.error.issues) {
      errors[issue.path[0]] = issue.message;
    }
    return { success: false, errors };
  }

  try {
    await connectMongo();
    await ContactModel.create(validation.data);
    revalidatePath("/dashboard/contacts");
    revalidatePath("/dashboard");

    const emailWarnings = [];

    try {
      await sendContactNotification(validation.data);
    } catch (emailErr) {
      console.error("Failed to send admin notification:", emailErr);
      emailWarnings.push("admin notification");
    }

    try {
      await sendAutoReply(validation.data);
    } catch (emailErr) {
      console.error("Failed to send auto-reply:", emailErr);
      emailWarnings.push("auto-reply");
    }

    const msg =
      emailWarnings.length > 0
        ? "Message saved. Note: " + emailWarnings.join(" & ") + " email failed."
        : "Message sent successfully! We'll get back to you soon.";

    return { success: true, message: msg };
  } catch (err) {
    console.error("Contact form error:", err);
    return {
      success: false,
      errors: { _form: "Failed to send message. Please try again." },
    };
  }
}

export async function getContacts() {
  if (!(await isAdmin())) return [];
  try {
    await connectMongo();
    const docs = await ContactModel.find({}).sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: d._id.toString(),
      name: d.name,
      email: d.email,
      message: d.message,
      status: d.status || "new",
      notes: d.notes || "",
      createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : "",
    }));
  } catch (error) {
    console.error("Failed to fetch contacts:", error);
    return [];
  }
}

export async function updateContactStatus(id, status) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(id)) return failed("Invalid contact id");
  if (!ALLOWED_STATUSES.has(status)) return failed("Invalid status");

  try {
    await connectMongo();
    const updated = await ContactModel.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true }
    );
    if (!updated) return failed("Contact inquiry not found");
    revalidatePath("/dashboard/contacts");
    revalidatePath("/dashboard");
    return { success: true, msg: `Marked as ${status}` };
  } catch (error) {
    console.error("Update contact status failed:", error);
    return failed("Failed to update status");
  }
}

export async function deleteContact(id) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(id)) return failed("Invalid contact id");

  try {
    await connectMongo();
    await ContactModel.findByIdAndDelete(id);
    revalidatePath("/dashboard/contacts");
    revalidatePath("/dashboard");
    return { success: true, msg: "Inquiry deleted" };
  } catch (error) {
    console.error("Delete contact failed:", error);
    return failed("Failed to delete inquiry");
  }
}
