import { Resend } from "resend";

let resendClient = null;

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

function getAdminEmail() {
  return process.env.ADMIN_EMAIL || "thetechresolver@gmail.com";
}

function getFromAddress() {
  return (
    process.env.EMAIL_FROM || "The Tech Resolver <onboarding@resend.dev>"
  );
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactNotification({ name, email, message }) {
  const resend = getResendClient();
  const { data, error } = await resend.emails.send({
    from: getFromAddress(),
    to: getAdminEmail(),
    replyTo: email,
    subject: `New Contact from ${escapeHtml(name)}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <table style="border-collapse:collapse;width:100%;max-width:500px">
        <tr><td style="padding:8px;font-weight:bold">Name:</td><td style="padding:8px">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:8px;font-weight:bold">Email:</td><td style="padding:8px">${escapeHtml(email)}</td></tr>
        <tr><td style="padding:8px;font-weight:bold">Message:</td><td style="padding:8px">${escapeHtml(message)}</td></tr>
      </table>
    `,
  });

  if (error) {
    console.error("Resend admin notification error:", error);
    throw new Error("Failed to send notification email");
  }
  return data;
}

export async function sendAutoReply({ name, email }) {
  const resend = getResendClient();
  const { data, error } = await resend.emails.send({
    from: getFromAddress(),
    to: email,
    subject: "Thank you for reaching out!",
    html: `
      <h2>Hi ${escapeHtml(name)},</h2>
      <p>Thank you for contacting The Tech Resolver. We've received your message and will get back to you within 24 hours.</p>
      <p>Best regards,<br/>The Tech Resolver Team</p>
    `,
  });

  if (error) {
    console.error("Resend auto-reply error:", error);
    throw new Error("Failed to send auto-reply email");
  }
  return data;
}
