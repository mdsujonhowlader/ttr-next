"use server";

import connectMongo from "@/lib/mongoose";
import Admin from "@/model/admin";
import Session from "@/model/session";
import { cookies } from "next/headers";
import { randomUUID } from "node:crypto";
import {
  createSessionToken,
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
} from "@/lib/session-token";
import { getRequestIp, hashSessionId, revokeCurrentSession } from "@/lib/auth";
import { failed } from "@/lib/action-result";
import { loginSchema } from "@/validation/validationSchema";

const MAX_ATTEMPTS = 5;
const BASE_COOLDOWN_MS = 1000;
const MAX_COOLDOWN_MS = 15 * 60 * 1000;
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000;

// NOTE: process-local only. Replace with a shared store (Redis / Mongo) when
// running on multiple serverless instances.
const attemptStore = new Map();

function checkRateLimit(identifier) {
  const now = Date.now();
  const record = attemptStore.get(identifier);

  if (!record || now - record.firstAttempt > ATTEMPT_WINDOW_MS) {
    attemptStore.set(identifier, { count: 0, firstAttempt: now, lockedUntil: 0 });
  }

  const current = attemptStore.get(identifier);
  if (current.lockedUntil > now) {
    return {
      allowed: false,
      retryAfter: Math.ceil((current.lockedUntil - now) / 1000),
    };
  }
  current.lockedUntil = 0;

  if (current.count >= MAX_ATTEMPTS) {
    const delay = Math.min(
      BASE_COOLDOWN_MS * 2 ** (current.count - MAX_ATTEMPTS),
      MAX_COOLDOWN_MS
    );
    current.lockedUntil = now + delay;
    return { allowed: false, retryAfter: Math.ceil(delay / 1000) };
  }

  current.count += 1;
  return { allowed: true };
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function loginAdmin(formData) {
  const validation = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!validation.success) {
    return failed("Please enter a valid email and password");
  }

  const ip = await getRequestIp();
  const rateCheck = checkRateLimit(ip);
  if (!rateCheck.allowed) {
    return failed(`Too many attempts. Try again in ${rateCheck.retryAfter} seconds.`);
  }

  try {
    await connectMongo();
    const email = validation.data.email.trim();
    const admin = await Admin.findOne({
      email: { $regex: `^${escapeRegExp(email)}$`, $options: "i" },
    }).select("+password");

    if (!admin || !(await admin.comparePassword(validation.data.password))) {
      return failed("Invalid email or password");
    }

    attemptStore.delete(ip);

    const sid = randomUUID();
    await Session.create({
      userId: admin._id,
      tokenHash: hashSessionId(sid),
      expiresAt: new Date(Date.now() + SESSION_TTL_SECONDS * 1000),
    });

    const token = await createSessionToken({ adminId: admin._id.toString(), sid });
    (await cookies()).set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_TTL_SECONDS,
    });

    return { success: true };
  } catch (error) {
    console.error("Login action failed:", error);
    return failed("An unexpected error occurred.");
  }
}

export async function logoutAdmin() {
  await revokeCurrentSession();
  (await cookies()).delete(SESSION_COOKIE);
  return { success: true };
}
