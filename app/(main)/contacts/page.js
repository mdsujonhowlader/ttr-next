"use client";

import { submitContact } from "@/actions/contactAction";
import PageHero from "@/components/site/PageHero";
import { useSiteSettings } from "@/components/site/SiteSettingsContext";
import SpotlightCard from "@/components/site/SpotlightCard";
import WhatsAppIcon from "@/components/site/WhatsAppIcon";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Facebook,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
  Youtube,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "react-hot-toast";

function FieldError({ id, children }) {
  if (!children) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-2 flex items-center gap-1.5 font-sans text-xs font-medium"
      style={{ color: "var(--field-dim)" }}
    >
      <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

export default function ContactPage() {
  const settings = useSiteSettings();
  const contact = settings?.contact || {};
  const wa = settings?.whatsapp || {};
  const socialLinks = settings?.socials || {};
  const waHref = buildWhatsAppUrl(wa.defaultMessage, wa.number);
  const bookingUrl =
    settings?.bookingUrl || "https://calendar.app.google/BuX1BTtuvSeTsbGN6";
  const email = contact.email || "info@techresolver.com";
  const phone = contact.phone || "+880 1797-125469";
  const phoneHref = `tel:${String(phone).replace(/[^+\d]/g, "")}`;
  const mapUrl =
    contact.mapEmbedUrl ||
    "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d116818.17319103966!2d90.42195359999997!3d23.798396199999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sbd!4v1751821993479!5m2!1sen!2sbd";

  const details = [
    {
      icon: MapPin,
      label: "Office",
      value: contact.officeAddress || "Banasree Block-D, Dhaka",
      copyable: false,
    },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: wa.displayNumber || WHATSAPP_DISPLAY,
      href: waHref,
      external: true,
      copyable: true,
    },
    { icon: Phone, label: "Phone", value: phone, href: phoneHref, copyable: true },
    {
      icon: Clock,
      label: "Work hours",
      value: contact.workHours || "Everyday 09:00 — 19:00 BST",
      copyable: false,
    },
    { icon: Mail, label: "Email", value: email, href: `mailto:${email}`, copyable: true },
  ];

  const socials = [
    { icon: WhatsAppIcon, label: "WhatsApp", href: waHref },
    socialLinks.facebook && { icon: Facebook, label: "Facebook", href: socialLinks.facebook },
    socialLinks.twitter && { icon: Twitter, label: "X", href: socialLinks.twitter },
    socialLinks.instagram && { icon: Instagram, label: "Instagram", href: socialLinks.instagram },
    socialLinks.linkedin && { icon: Linkedin, label: "LinkedIn", href: socialLinks.linkedin },
    socialLinks.youtube && { icon: Youtube, label: "YouTube", href: socialLinks.youtube },
  ].filter(Boolean);

  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [copiedLabel, setCopiedLabel] = useState("");

  async function handleCopy(label, value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      toast.success(`${label} copied to clipboard`);
      setTimeout(() => setCopiedLabel(""), 2000);
    } catch {
      toast.error("Unable to copy right now");
    }
  }

  async function handleSubmit(formData) {
    setLoading(true);
    setErrors({});
    setSuccess(false);

    try {
      const res = await submitContact(formData);
      if (res.success) {
        setSuccess(true);
        formRef.current?.reset();
        setTimeout(() => setSuccess(false), 6000);
      } else if (res.errors) {
        setErrors(res.errors);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHero
        eyebrow="05 / Contact"
        title={
          <>
            Let&apos;s talk
            <br />
            <span className="banded-text">about your next release.</span>
          </>
        }
        description="Have an ambitious roadmap, a complex product challenge, or just want to explore working together? Send a note and we'll respond within 24 hours."
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={`mailto:${email}`} className="btn-brand">
            <Mail className="size-4" aria-hidden="true" />
            Email us directly
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <WhatsAppIcon className="size-4" style={{ color: "#25D366" }} />
            Chat on WhatsApp
          </a>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <Calendar className="size-4" aria-hidden="true" />
            Book a discovery call
          </a>
        </div>
      </PageHero>

      <section className="section-block">
        <div className="site-container grid gap-6 md:grid-cols-[1.32fr_1fr] md:items-start">
          <SpotlightCard className="p-6 sm:p-8 lg:p-10">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full" style={{ background: "var(--primary)" }} aria-hidden="true" />
                <span className="label-mono">Project brief</span>
              </div>
              <span className="font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
                Avg. response: &lt; 24h
              </span>
            </div>

            {errors._form ? (
              <div
                role="alert"
                className="mb-6 flex items-center gap-3 rounded-xl border p-4 font-sans text-sm"
                style={{
                  borderColor: "var(--field-dim)",
                  background: "color-mix(in oklab, var(--field-dim) 10%, transparent)",
                  color: "var(--field-dim)",
                }}
              >
                <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                {errors._form}
              </div>
            ) : null}

            {success ? (
              <div
                role="status"
                className="mb-6 flex items-center gap-3 rounded-xl border p-4 font-sans text-sm"
                style={{
                  borderColor: "var(--primary)",
                  background: "color-mix(in oklab, var(--primary) 12%, transparent)",
                  color: "var(--primary)",
                }}
              >
                <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                Message sent successfully. Our senior team will be in touch shortly.
              </div>
            ) : null}

            <form ref={formRef} action={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="label-mono block">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Rivera"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className="field-line mt-2"
                  style={errors.name ? { borderColor: "var(--field-dim)" } : undefined}
                />
                <FieldError id="name-error">{errors.name}</FieldError>
              </div>

              <div>
                <label htmlFor="email" className="label-mono block">
                  Work email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="alex@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="field-line mt-2"
                  style={errors.email ? { borderColor: "var(--field-dim)" } : undefined}
                />
                <FieldError id="email-error">{errors.email}</FieldError>
              </div>

              <div>
                <label htmlFor="message" className="label-mono block">
                  Tell us about your project
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Share your goals, key features, timeline, and anything else we should know..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className="field-line mt-2 resize-none"
                  style={errors.message ? { borderColor: "var(--field-dim)" } : undefined}
                />
                <FieldError id="message-error">{errors.message}</FieldError>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-brand w-full py-3 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Sending message...
                  </>
                ) : (
                  <>
                    <Send className="size-4" aria-hidden="true" />
                    Send message
                  </>
                )}
              </button>
            </form>
          </SpotlightCard>

          <aside className="space-y-5">
            <SpotlightCard className="p-6 sm:p-7">
              <span className="label-mono">Direct channels</span>
              <h2
                className="mt-3 font-sans text-xl font-semibold tracking-tight"
                style={{ color: "var(--foreground)" }}
              >
                Reach our team directly
              </h2>

              <div className="mt-6 divide-y" style={{ borderColor: "var(--border)" }}>
                {details.map(({ icon: Icon, label, value, href, external, copyable }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          borderColor: "var(--border-strong)",
                          background: "var(--muted)",
                        }}
                      >
                        <Icon className="size-4" style={{ color: "var(--primary)" }} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="label-mono">{label}</p>
                        {href ? (
                          <a
                            href={href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noopener noreferrer" : undefined}
                            className="mt-0.5 block truncate font-sans text-sm font-medium transition-colors hover:text-[var(--primary)]"
                            style={{ color: "var(--foreground)" }}
                          >
                            {value}
                          </a>
                        ) : (
                          <p
                            className="mt-0.5 truncate font-sans text-sm font-medium"
                            style={{ color: "var(--foreground)" }}
                          >
                            {value}
                          </p>
                        )}
                      </div>
                    </div>

                    {copyable ? (
                      <button
                        type="button"
                        onClick={() => handleCopy(label, value)}
                        aria-label={`Copy ${label}`}
                        className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                        style={{
                          borderColor: "var(--border)",
                          color: "var(--muted-foreground)",
                        }}
                      >
                        {copiedLabel === label ? (
                          <Check className="size-3.5" style={{ color: "var(--primary)" }} aria-hidden="true" />
                        ) : (
                          <Copy className="size-3.5" aria-hidden="true" />
                        )}
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-6 sm:p-7">
              <span className="label-mono">Social</span>
              <p className="mt-2 font-sans text-sm" style={{ color: "var(--muted-foreground)" }}>
                Follow software releases, engineering notes, and company updates.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-xl border transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                    style={{
                      borderColor: "var(--border-strong)",
                      background: "var(--muted)",
                      color: "var(--muted-foreground)",
                    }}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </SpotlightCard>
          </aside>
        </div>
      </section>

      <section className="section-block border-b-0">
        <div className="site-container">
          <div
            className="relative isolate overflow-hidden rounded-2xl border"
            style={{
              borderColor: "var(--border-strong)",
              background: "var(--muted)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <iframe
              src={mapUrl}
              height="380"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The Tech Resolver office location in Dhaka"
              className="studio-map-frame block h-[380px] w-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}
