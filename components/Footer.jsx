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
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import NewsletterForm from "./NewsletterForm";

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
      { name: "WhatsApp", href: buildWhatsAppUrl(), external: true },
      { name: "GitHub", href: "https://github.com", external: true },
      { name: "X / Twitter", href: "https://x.com", external: true },
      { name: "LinkedIn", href: "https://linkedin.com", external: true },
      { name: "Facebook", href: "https://facebook.com/thetechresolver", external: true },
    ],
  },
];

const socials = [
  { icon: WhatsAppIcon, label: "WhatsApp", href: buildWhatsAppUrl() },
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: Twitter, label: "X", href: "https://x.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/thetechresolver" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
];

export default function Footer() {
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
              A software engineering company building enterprise web platforms,
              AI automation systems, and scalable digital solutions for
              businesses worldwide.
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
                <span>Banasree, Dhaka · Working globally</span>
              </p>
              <a
                href="mailto:info@techresolver.com"
                className="flex items-center gap-2.5 transition-colors hover:text-[var(--primary)]"
              >
                <Mail
                  className="size-4 shrink-0"
                  style={{ color: "var(--primary)" }}
                  aria-hidden="true"
                />
                info@techresolver.com
              </a>
              <a
                href="tel:+8801797125469"
                className="flex items-center gap-2.5 transition-colors hover:text-[var(--primary)]"
              >
                <Phone
                  className="size-4 shrink-0"
                  style={{ color: "var(--primary)" }}
                  aria-hidden="true"
                />
                +880 1797-125469
              </a>
              <a
                href={buildWhatsAppUrl()}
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
          <p>&copy; {new Date().getFullYear()} The Tech Resolver. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-2">
              <span
                className="blink-soft size-1.5 rounded-full"
                style={{ background: "var(--primary)" }}
                aria-hidden="true"
              />
              Accepting Q1 2027 projects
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
