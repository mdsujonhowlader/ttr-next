import { cookies, headers } from "next/headers";
import { createHash } from "node:crypto";
import connectMongo from "@/lib/mongoose";
import Session from "@/model/session";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session-token";

export { SESSION_COOKIE };

export function hashSessionId(sid) {
  return createHash("sha256").update(sid).digest("hex");
}

// Verifies the signed token AND that the session has not been revoked in the DB.
export async function getAdminSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const payload = await verifySessionToken(token);
  if (!payload?.sub || !payload?.sid) return null;

  await connectMongo();
  const session = await Session.findOne({
    tokenHash: hashSessionId(payload.sid),
    expiresAt: { $gt: new Date() },
  }).lean();

  if (!session || session.userId?.toString() !== payload.sub) return null;
  return { adminId: payload.sub, sid: payload.sid };
}

export async function isAdmin() {
  return Boolean(await getAdminSession());
}

export async function getRequestIp() {
  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown"
  );
}

export async function revokeCurrentSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const payload = await verifySessionToken(token);
  if (!payload?.sid) return;

  try {
    await connectMongo();
    await Session.deleteOne({ tokenHash: hashSessionId(payload.sid) });
  } catch (error) {
    console.error("Failed to revoke session:", error);
  }
}
