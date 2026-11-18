"use client";

import { submitContact } from "@/actions/contactAction";
import PageHero from "@/components/site/PageHero";
import {
  AlertCircle,
  CheckCircle,
  Clock,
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
import Link from "next/link";
import { useRef, useState } from "react";

const details = [
  { icon: MapPin, label: "Office", value: "Banasree Block-D, Dhaka" },
  { icon: Phone, label: "Phone", value: "+880 1797-125469" },
  { icon: Clock, label: "Work hours", value: "Everyday 09:00 — 19:00" },
  { icon: Mail, label: "Email", value: "thetechresolver@support.com" },
];

const socials = [
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/thetechresolver" },
  { icon: Twitter, label: "X", href: "https://twitter.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
];

function FieldError({ children }) {
  if (!children) return null;
  return (
    <p className="mt-2 flex items-center gap-1.5 font-mono text-[11px]" style={{ color: "var(--field-dim)" }}>
      <AlertCircle className="size-3" />
      {children}
    </p>
  );
}

export default function ContactPage() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  async function handleSubmit(formData) {
    setLoading(true);
    setErrors({});
    setSuccess(false);

    const res = await submitContact(formData);

    setLoading(false);

    if (res.success) {
      setSuccess(true);
      formRef.current?.reset();
      setTimeout(() => setSuccess(false), 5000);
    } else if (res.errors) {
      setErrors(res.errors);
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
            <span style={{ color: "var(--primary)" }}>about your project.</span>
          </>
        }
        description="Have a question, an idea, or just want to say hello? Send a note and we'll get back within 24 hours."
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="mailto:thetechresolver@support.com" className="btn-brand">
            <Mail className="size-3.5" />
            Email us
          </a>
          <a
            href="https://calendar.app.google/BuX1BTtuvSeTsbGN6"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            Book a call
          </a>
        </div>
      </PageHero>

      <section className="section-block">
        <div className="site-container grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="border p-6 sm:p-8" style={{ borderColor: "var(--border)" }}>
            <div className="mb-8 flex items-center gap-2">
              <span className="size-1.5" style={{ background: "var(--primary)" }} />
              <span className="label-mono">/ brief</span>
            </div>

            {errors._form ? (
              <div
                className="mb-6 flex items-center gap-3 border p-4 font-mono text-xs"
                style={{ borderColor: "var(--field-dim)", color: "var(--field-dim)" }}
              >
                <AlertCircle className="size-4 shrink-0" />
                {errors._form}
              </div>
            ) : null}

            {success ? (
              <div
                className="mb-6 flex items-center gap-3 border p-4 font-mono text-xs"
                style={{ borderColor: "var(--primary)", color: "var(--primary)" }}
              >
                <CheckCircle className="size-4 shrink-0" />
                Message sent successfully. We&apos;ll be in touch soon.
              </div>
            ) : null}

            <form ref={formRef} action={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="label-mono">Your name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  aria-invalid={Boolean(errors.name)}
                  className="field-line mt-2"
                  style={errors.name ? { borderColor: "var(--field-dim)" } : undefined}
                />
                <FieldError>{errors.name}</FieldError>
              </div>

              <div>
                <label htmlFor="email" className="label-mono">Your email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className="field-line mt-2"
                  style={errors.email ? { borderColor: "var(--field-dim)" } : undefined}
                />
                <FieldError>{errors.email}</FieldError>
              </div>

              <div>
                <label htmlFor="message" className="label-mono">Your message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell us about your project or question..."
                  aria-invalid={Boolean(errors.message)}
                  className="field-line mt-2 resize-none"
                  style={errors.message ? { borderColor: "var(--field-dim)" } : undefined}
                />
                <FieldError>{errors.message}</FieldError>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-brand w-full disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="size-3.5" />
                    Send message
                  </>
                )}
              </button>
            </form>
          </div>

          <aside className="space-y-6">
            <div className="panel">
              <span className="label-mono">Contact info</span>
              <h2
                className="mt-3 font-sans text-xl font-semibold tracking-tight"
                style={{ color: "var(--foreground)" }}
              >
                Reach us directly
              </h2>
              <div className="mt-6 divide-y" style={{ borderColor: "var(--border)" }}>
                {details.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3 py-4 first:pt-0">
                    <span
                      className="flex size-9 shrink-0 items-center justify-center border"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <Icon className="size-4" style={{ color: "var(--primary)" }} />
                    </span>
                    <div>
                      <p className="label-mono">{label}</p>
                      <p className="mt-1 font-mono text-xs" style={{ color: "var(--foreground)" }}>
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel">
              <span className="label-mono">Follow us</span>
              <div className="mt-4 flex flex-wrap gap-2">
                {socials.map(({ icon: Icon, label, href }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-9 items-center justify-center border transition-colors"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <Icon className="size-3.5" style={{ color: "var(--muted-foreground)" }} />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-block border-t-0">
        <div className="site-container">
          <div className="border" style={{ borderColor: "var(--border)" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d116818.17319103966!2d90.42195359999997!3d23.798396199999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sbd!4v1751821993479!5m2!1sen!2sbd"
              height="350"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office location"
              className="w-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}
