"use client";

import { Button, Field, Input, Label, Textarea } from "@headlessui/react";
import { ArrowUpRight, CheckCircle2, Clock, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "react-hot-toast";

import { submitContact } from "@/actions/contactAction";
import SectionHeading from "@/components/site/SectionHeading";
import { useSiteSettings } from "@/components/site/SiteSettingsContext";
import SpotlightCard from "@/components/site/SpotlightCard";
import WhatsAppIcon from "@/components/site/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const perks = [
  "Direct access to senior engineers & founders",
  "Transparent weekly milestones & staging previews",
  "Clean architecture engineered to scale from day one",
];

export default function SmallContactSection() {
  const settings = useSiteSettings();
  const bookingUrl =
    settings?.bookingUrl || "https://calendar.app.google/BuX1BTtuvSeTsbGN6";
  const waHref = buildWhatsAppUrl(
    settings?.whatsapp?.defaultMessage,
    settings?.whatsapp?.number
  );
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData) {
    setLoading(true);
    try {
      const result = await submitContact(formData);
      if (result.success) {
        toast.success(result.message);
        formRef.current?.reset();
      } else if (result.errors) {
        toast.error(Object.values(result.errors).join(", "));
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section-block cv-auto-section">
      <div className="site-container">
        <SectionHeading
          eyebrow="07 / Start a project"
          title="Have an ambitious idea in mind?"
          description="Share what you're building. We'll respond within 24 hours with thoughtful architecture ideas, a clear scope, and an honest timeline."
        />

        <SpotlightCard className="mt-10 grid overflow-hidden rounded-3xl md:grid-cols-[1.02fr_1.18fr] sm:mt-12">
          <div
            className="flex flex-col justify-between border-b p-6 sm:p-8 md:border-r md:border-b-0 lg:p-10"
            style={{
              borderColor: "var(--border)",
              background: "color-mix(in oklab, var(--muted) 45%, var(--card))",
            }}
          >
            <div>
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[0.7rem]"
                style={{
                  borderColor: "color-mix(in oklab, var(--primary) 35%, var(--border-strong))",
                  color: "var(--primary)",
                  background: "color-mix(in oklab, var(--primary) 10%, transparent)",
                }}
              >
                <Clock className="size-3" aria-hidden="true" />
                Typical reply &lt; 24 hours
              </span>

              <h3
                className="mt-6 font-sans text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
                style={{ color: "var(--foreground)" }}
              >
                Your vision, engineered for real users.
              </h3>

              <p
                className="mt-4 font-sans text-sm leading-relaxed text-pretty sm:text-[0.95rem]"
                style={{ color: "var(--muted-foreground)" }}
              >
                We embed seamlessly alongside your team — from initial system
                design through launch and post-release optimization. No fluff,
                just focused senior delivery.
              </p>

              <ul className="mt-8 space-y-3.5">
                {perks.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-sans text-sm"
                    style={{ color: "var(--foreground)" }}
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0"
                      style={{ color: "var(--primary)" }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="mt-10 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t pt-5 font-mono text-xs"
              style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}
            >
              <span>Prefer a live chat?</span>
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline underline-offset-4 transition-colors hover:text-[var(--primary)]"
                style={{ color: "var(--foreground)" }}
              >
                Book 30 min directly
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4 transition-colors hover:text-[var(--primary)]"
                style={{ color: "var(--foreground)" }}
              >
                <WhatsAppIcon className="size-3.5" style={{ color: "#25D366" }} />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <form
            ref={formRef}
            action={handleSubmit}
            className="space-y-4 p-7 sm:p-10"
          >
            <Field>
              <Label className="label-mono block">Your name</Label>
              <Input
                name="name"
                autoComplete="name"
                placeholder="Alex Rivera"
                required
                className="field-line mt-2"
              />
            </Field>
            <Field>
              <Label className="label-mono block">Work email</Label>
              <Input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="alex@company.com"
                required
                className="field-line mt-2"
              />
            </Field>
            <Field>
              <Label className="label-mono block">Project brief</Label>
              <Textarea
                name="message"
                rows={5}
                placeholder="Tell us about your product, goals, and target launch window..."
                required
                className="field-line mt-2 resize-none"
              />
            </Field>
            <Button
              type="submit"
              disabled={loading}
              className="btn-brand mt-2 w-full py-3 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Sending brief...
                </>
              ) : (
                <>
                  Send project brief
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </form>
        </SpotlightCard>
      </div>
    </section>
  );
}
