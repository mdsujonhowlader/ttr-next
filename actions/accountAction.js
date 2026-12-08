"use server";

import { failed, unauthorized } from "@/lib/action-result";
import { getAdminSession, hashSessionId } from "@/lib/auth";
import connectMongo from "@/lib/mongoose";
import { isValidId } from "@/lib/validate-id";
import Admin from "@/model/admin";
import Session from "@/model/session";
import { revalidatePath } from "next/cache";
import { z } from "zod";

export async function getAdminAccountInfo() {
  const session = await getAdminSession();
  if (!session) return null;

  try {
    await connectMongo();
    const currentHash = hashSessionId(session.sid);
    const [admin, sessions] = await Promise.all([
      Admin.findById(session.adminId).lean(),
      Session.find({
        userId: session.adminId,
        expiresAt: { $gt: new Date() },
      })
        .sort({ expiresAt: -1 })
        .lean(),
    ]);

    if (!admin) return null;

    return {
      email: admin.email,
      sessions: sessions.map((s) => ({
        id: s._id.toString(),
        isCurrent: s.tokenHash === currentHash,
        expiresAt: s.expiresAt ? new Date(s.expiresAt).toISOString() : "",
      })),
    };
  } catch (error) {
    console.error("Failed to load account info:", error);
    return null;
  }
}

export async function updateAdminEmail(newEmail, currentPassword) {
  const session = await getAdminSession();
  if (!session) return unauthorized();

  const parsed = z.email().safeParse(String(newEmail || "").trim().toLowerCase());
  if (!parsed.success) return failed("Please enter a valid email address");
  if (!currentPassword) return failed("Current password is required");

  try {
    await connectMongo();
    const admin = await Admin.findById(session.adminId).select("+password");
    if (!admin) return failed("Admin account not found");

    const ok = await admin.comparePassword(String(currentPassword));
    if (!ok) return failed("Current password is incorrect");

    const duplicate = await Admin.findOne({
      email: parsed.data,
      _id: { $ne: admin._id },
    }).lean();
    if (duplicate) return failed("Another admin already uses this email");

    admin.email = parsed.data;
    await admin.save();
    revalidatePath("/dashboard/account");
    return { success: true, msg: "Admin email updated successfully" };
  } catch (error) {
    console.error("Failed to update admin email:", error);
    return failed("Failed to update email");
  }
}

export async function changeAdminPassword(currentPassword, newPassword) {
  const session = await getAdminSession();
  if (!session) return unauthorized();

  const nextPass = String(newPassword || "");
  if (nextPass !== nextPass.trim()) {
    return failed("Password cannot start or end with spaces");
  }
  if (nextPass.length < 8) {
    return failed("New password must be at least 8 characters long");
  }

  try {
    await connectMongo();
    const admin = await Admin.findById(session.adminId).select("+password");
    if (!admin) return failed("Admin account not found");

    const ok = await admin.comparePassword(String(currentPassword || ""));
    if (!ok) return failed("Current password is incorrect");

    admin.password = nextPass;
    await admin.save();

    const currentHash = hashSessionId(session.sid);
    await Session.deleteMany({
      userId: admin._id,
      tokenHash: { $ne: currentHash },
    });

    revalidatePath("/dashboard/account");
    return {
      success: true,
      msg: "Password updated and other sessions revoked",
    };
  } catch (error) {
    console.error("Failed to change password:", error);
    return failed("Failed to change password");
  }
}

export async function revokeSessionById(sessionId) {
  const session = await getAdminSession();
  if (!session) return unauthorized();
  if (!isValidId(sessionId)) return failed("Invalid session id");

  try {
    await connectMongo();
    const currentHash = hashSessionId(session.sid);
    const deleted = await Session.findOneAndDelete({
      _id: sessionId,
      userId: session.adminId,
      tokenHash: { $ne: currentHash },
    });
    if (!deleted) return failed("Session not found or cannot revoke current session");
    revalidatePath("/dashboard/account");
    return { success: true, msg: "Session revoked" };
  } catch (error) {
    console.error("Failed to revoke session:", error);
    return failed("Failed to revoke session");
  }
}

export async function revokeOtherSessions() {
  const session = await getAdminSession();
  if (!session) return unauthorized();

  try {
    await connectMongo();
    const currentHash = hashSessionId(session.sid);
    const res = await Session.deleteMany({
      userId: session.adminId,
      tokenHash: { $ne: currentHash },
    });
    revalidatePath("/dashboard/account");
    return {
      success: true,
      msg: `Revoked ${res.deletedCount} other session(s)`,
    };
  } catch (error) {
    console.error("Failed to revoke other sessions:", error);
    return failed("Failed to revoke sessions");
  }
}
