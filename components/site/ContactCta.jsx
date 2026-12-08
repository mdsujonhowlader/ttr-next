import { getSiteSettings } from "@/actions/siteSettingsAction";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowUpRight, Calendar } from "lucide-react";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import WhatsAppIcon from "./WhatsAppIcon";

export default async function ContactCta({
  eyebrow = "Start a conversation",
  title = "Ready to build something category-defining?",
  description = "Tell us what you're shipping next. We'll respond within 24 hours with a clear architecture perspective, scope, and timeline.",
  href = "/contacts",
  label = "Start a project",
}) {
  const settings = await getSiteSettings();
  const bookingUrl =
    settings?.bookingUrl || "https://calendar.app.google/BuX1BTtuvSeTsbGN6";
  const waUrl = buildWhatsAppUrl(
    settings?.whatsapp?.defaultMessage,
    settings?.whatsapp?.number
  );

  return (
    <section className="section-block border-b-0">
      <div className="site-container">
        <div
          className="relative isolate overflow-hidden rounded-3xl border px-6 py-12 sm:px-12 sm:py-16"
          style={{
            borderColor: "var(--border-strong)",
            background: "var(--card)",
            boxShadow: "var(--shadow-elevated)",
          }}
        >
          <div
            aria-hidden="true"
            className="studio-grid-bg pointer-events-none absolute inset-0 opacity-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(55% 80% at 85% 0%, color-mix(in oklab, var(--primary) 18%, transparent), transparent 65%), radial-gradient(45% 70% at 10% 100%, color-mix(in oklab, var(--field-crest) 12%, transparent), transparent 65%)",
            }}
          />

          <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={description}
            />

            <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center md:shrink-0">
              <Link href={href} className="btn-brand w-full px-5 py-3 sm:w-auto">
                {label}
                <ArrowUpRight className="size-4" />
              </Link>
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full px-5 py-3 sm:w-auto"
              >
                <Calendar className="size-4" />
                Book a discovery call
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full px-5 py-3 sm:w-auto"
              >
                <WhatsAppIcon className="size-4" style={{ color: "#25D366" }} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
