// Edge-safe session token helper (uses Web Crypto so it works in proxy + Node).
// Token format: <base64url payload>.<base64url HMAC-SHA256 signature>

const encoder = new TextEncoder();
const decoder = new TextDecoder();

export const SESSION_COOKIE = "admin-auth";
export const SESSION_TTL_SECONDS = 60 * 60 * 24;

function getSecret() {
  const secret = process.env.SESSION_SECRET;
  if (secret && secret.length >= 32) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "SESSION_SECRET must be set to at least 32 characters in production"
    );
  }
  return "ttr-next-development-only-session-secret-change-me";
}

async function getKey() {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

function toBase64Url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value) {
  const base64 =
    value.replace(/-/g, "+").replace(/_/g, "/") +
    "=".repeat((4 - (value.length % 4)) % 4);
  return Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
}

export async function createSessionToken({ adminId, sid, ttlSeconds = SESSION_TTL_SECONDS }) {
  const now = Math.floor(Date.now() / 1000);
  const payload = { sub: adminId, sid, iat: now, exp: now + ttlSeconds };
  const encoded = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const signature = new Uint8Array(
    await crypto.subtle.sign("HMAC", await getKey(), encoder.encode(encoded))
  );
  return `${encoded}.${toBase64Url(signature)}`;
}

export async function verifySessionToken(token) {
  try {
    if (typeof token !== "string") return null;
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    const [encoded, signaturePart] = parts;

    const valid = await crypto.subtle.verify(
      "HMAC",
      await getKey(),
      fromBase64Url(signaturePart),
      encoder.encode(encoded)
    );
    if (!valid) return null;

    const payload = JSON.parse(decoder.decode(fromBase64Url(encoded)));
    if (
      typeof payload.sub !== "string" ||
      typeof payload.sid !== "string" ||
      typeof payload.exp !== "number" ||
      payload.exp <= Math.floor(Date.now() / 1000)
    ) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}
