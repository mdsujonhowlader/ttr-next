export const DEFAULT_WHATSAPP_NUMBER = "8801797125469";

const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
const sanitizedNumber =
  typeof rawNumber === "string" ? rawNumber.replace(/\D/g, "") : "";

export const WHATSAPP_NUMBER = sanitizedNumber || DEFAULT_WHATSAPP_NUMBER;

export const WHATSAPP_DISPLAY = "+880 1797-125469";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi The Tech Resolver team, I'd like to discuss a software project.";

export const WHATSAPP_TOPICS = [
  {
    label: "Web / SaaS Platform",
    message:
      "Hi The Tech Resolver team, I want to build a custom web / SaaS platform.",
  },
  {
    label: "AI & Automation",
    message:
      "Hi The Tech Resolver team, I'm interested in AI workflows & automation.",
  },
  {
    label: "Mobile App / MVP",
    message:
      "Hi The Tech Resolver team, I'd like to discuss a mobile app or MVP.",
  },
  {
    label: "Support / Bug Fix",
    message:
      "Hi The Tech Resolver team, I need engineering support or bug fixing.",
  },
];

/**
 * Builds a WhatsApp click-to-chat URL with an encoded default or custom message.
 */
export function buildWhatsAppUrl(
  message = DEFAULT_WHATSAPP_MESSAGE,
  numberOverride = ""
) {
  const digits =
    typeof numberOverride === "string" && numberOverride.replace(/\D/g, "")
      ? numberOverride.replace(/\D/g, "")
      : WHATSAPP_NUMBER;

  const text =
    typeof message === "string" && message.trim()
      ? message.trim()
      : DEFAULT_WHATSAPP_MESSAGE;

  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
