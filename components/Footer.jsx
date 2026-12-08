import Link from "next/link";
import {
  ArrowUpRight,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";

import WhatsAppIcon from "@/components/site/WhatsAppIcon";
import { DEFAULT_SITE_SETTINGS } from "@/lib/site-defaults";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import NewsletterForm from "./NewsletterForm";

export default function Footer({ settings = DEFAULT_SITE_SETTINGS }) {
  const contact = settings?.contact || DEFAULT_SITE_SETTINGS.contact;
  const whatsapp = settings?.whatsapp || DEFAULT_SITE_SETTINGS.whatsapp;
  const socialLinks = settings?.socials || DEFAULT_SITE_SETTINGS.socials;
  const waHref = buildWhatsAppUrl(whatsapp.defaultMessage, whatsapp.number);
  const phoneHref = `tel:${String(contact.phone || "").replace(/[^+\d]/g, "")}`;

  const columns = [
    {
      title: "Solutions",
      links: [
        { name: "Home", href: "/" },
        { name: "Services", href: "/services" },
        { name: "Projects", href: "/projects" },
        { name: "Engineering Blog", href: "/blogs" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About us", href: "/about" },
        { name: "Growth & Marketing", href: "/digitalmarketing" },
        { name: "Start a project", href: "/contacts" },
        { name: "Careers", href: "/contacts" },
      ],
    },
    {
      title: "Connect",
      links: [
        { name: "WhatsApp", href: waHref, external: true },
        socialLinks.github && { name: "GitHub", href: socialLinks.github, external: true },
        socialLinks.twitter && { name: "X / Twitter", href: socialLinks.twitter, external: true },
        socialLinks.linkedin && { name: "LinkedIn", href: socialLinks.linkedin, external: true },
        socialLinks.facebook && { name: "Facebook", href: socialLinks.facebook, external: true },
      ].filter(Boolean),
    },
  ];

  const socials = [
    { icon: WhatsAppIcon, label: "WhatsApp", href: waHref },
    socialLinks.github && { icon: Github, label: "GitHub", href: socialLinks.github },
    socialLinks.twitter && { icon: Twitter, label: "X", href: socialLinks.twitter },
    socialLinks.linkedin && { icon: Linkedin, label: "LinkedIn", href: socialLinks.linkedin },
    socialLinks.instagram && { icon: Instagram, label: "Instagram", href: socialLinks.instagram },
    socialLinks.facebook && { icon: Facebook, label: "Facebook", href: socialLinks.facebook },
    socialLinks.youtube && { icon: Youtube, label: "YouTube", href: socialLinks.youtube },
  ].filter(Boolean);

  return (
    <footer
      className="relative overflow-hidden border-t"
      style={{
        borderColor: "var(--border)",
        background: "color-mix(in oklab, var(--card) 55%, var(--background))",
      }}
    >
      <div className="site-container py-14 sm:py-16 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.55fr_0.9fr_0.9fr_0.9fr_1.45fr] lg:gap-12">
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span
                className="size-2.5 rounded-full"
                style={{ background: "var(--primary)" }}
                aria-hidden="true"
              />
              <span
                className="font-sans text-base font-semibold tracking-tight"
                style={{ color: "var(--foreground)" }}
              >
                the<span style={{ color: "var(--primary)" }}>tech</span>resolver
              </span>
            </Link>
            <p
              className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-pretty"
              style={{ color: "var(--muted-foreground)" }}
            >
              {settings?.tagline || DEFAULT_SITE_SETTINGS.tagline}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-lg border transition-colors duration-200 hover:border-[var(--primary)] hover:text-[var(--primary)]"
                  style={{
                    borderColor: "var(--border-strong)",
                    background: "var(--card)",
                    color: "var(--muted-foreground)",
                  }}
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="label-mono">{column.title}</h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.name}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-sans text-sm transition-colors hover:text-[var(--primary)]"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {link.name}
                        <ArrowUpRight className="size-3 opacity-60" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="font-sans text-sm transition-colors hover:text-[var(--primary)]"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="label-mono">Direct line</h3>
            <div
              className="mt-5 space-y-3 font-sans text-sm"
              style={{ color: "var(--muted-foreground)" }}
            >
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0"
                  style={{ color: "var(--primary)" }}
                  aria-hidden="true"
                />
                <span>{contact.shortLocation}</span>
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[var(--primary)]"
              >
                <Mail
                  className="size-4 shrink-0"
                  style={{ color: "var(--primary)" }}
                  aria-hidden="true"
                />
                {contact.email}
              </a>
              <a
                href={phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-[var(--primary)]"
              >
                <Phone
                  className="size-4 shrink-0"
                  style={{ color: "var(--primary)" }}
                  aria-hidden="true"
                />
                {contact.phone}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-[var(--primary)]"
              >
                <WhatsAppIcon
                  className="size-4 shrink-0"
                  style={{ color: "var(--primary)" }}
                />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="size-3 opacity-60" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-7">
              <p
                className="mb-2.5 font-sans text-sm font-medium"
                style={{ color: "var(--foreground)" }}
              >
                Engineering &amp; product notes
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t" style={{ borderColor: "var(--border)" }}>
        <div
          className="site-container flex flex-col items-center justify-between gap-4 pt-5 pb-20 font-mono text-xs sm:flex-row"
          style={{ color: "var(--muted-foreground)" }}
        >
          <p>
            &copy; {new Date().getFullYear()}{" "}
            {settings?.siteName || DEFAULT_SITE_SETTINGS.siteName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-2">
              <span
                className="blink-soft size-1.5 rounded-full"
                style={{ background: "var(--primary)" }}
                aria-hidden="true"
              />
              {settings?.availabilityStatus ||
                DEFAULT_SITE_SETTINGS.availabilityStatus}
            </span>
            <Link href="/contacts" className="transition-colors hover:text-[var(--primary)]">
              Contact
            </Link>
            <Link href="/about" className="transition-colors hover:text-[var(--primary)]">
              About
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
