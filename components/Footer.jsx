import Link from "next/link";
import {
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

import NewsletterForm from "./NewsletterForm";

const columns = [
  {
    title: "Explore",
    links: [
      { name: "Home", href: "/" },
      { name: "Services", href: "/services" },
      { name: "Projects", href: "/projects" },
      { name: "Blogs", href: "/blogs" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About us", href: "/about" },
      { name: "Contact", href: "/contacts" },
      { name: "Digital marketing", href: "/digitalmarketing" },
      { name: "Careers", href: "/contacts" },
    ],
  },
  {
    title: "Connect",
    links: [
      { name: "GitHub", href: "https://github.com" },
      { name: "X / Twitter", href: "https://x.com" },
      { name: "LinkedIn", href: "https://linkedin.com" },
      { name: "Instagram", href: "https://instagram.com" },
    ],
  },
];

const socials = [
  { icon: Github, label: "GitHub" },
  { icon: Twitter, label: "X" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook, label: "Facebook" },
  { icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: "var(--border)" }}>
      <div className="site-container py-14">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.3fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="size-2" style={{ background: "var(--primary)" }} />
              <span className="font-mono text-sm font-medium" style={{ color: "var(--foreground)" }}>
                thetechresolver
              </span>
            </div>
            <p className="mt-5 max-w-xs font-mono text-xs leading-6" style={{ color: "var(--muted-foreground)" }}>
              A digital product studio building fast, beautiful software and
              growth systems for businesses that want to move forward.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex size-8 items-center justify-center border"
                  style={{ borderColor: "var(--border)" }}
                >
                  <Icon className="size-3.5" />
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
                    <Link
                      href={link.href}
                      className="font-sans text-sm transition-colors hover:text-[var(--primary)]"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="label-mono">Get in touch</h3>
            <div className="mt-5 space-y-3 font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-3.5 shrink-0" style={{ color: "var(--primary)" }} />
                Badda, Dhaka, Bangladesh, 1207
              </p>
              <a href="mailto:info@techresolver.com" className="flex items-center gap-2 hover:text-[var(--primary)]">
                <Mail className="size-3.5 shrink-0" style={{ color: "var(--primary)" }} />
                info@techresolver.com
              </a>
              <a href="tel:+8801797125469" className="flex items-center gap-2 hover:text-[var(--primary)]">
                <Phone className="size-3.5 shrink-0" style={{ color: "var(--primary)" }} />
                +880 1797-125469
              </a>
            </div>
            <div className="mt-7">
              <p className="mb-3 font-mono text-xs" style={{ color: "var(--foreground)" }}>
                Weekly insights, no spam
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t" style={{ borderColor: "var(--border)" }}>
        <div className="site-container flex flex-col items-center justify-between gap-4 py-5 font-mono text-[11px] sm:flex-row" style={{ color: "var(--muted-foreground)" }}>
          <p>&copy; {new Date().getFullYear()} The Tech Resolver. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="#" className="hover:text-[var(--primary)]">Privacy</Link>
            <Link href="#" className="hover:text-[var(--primary)]">Terms</Link>
            <Link href="#" className="hover:text-[var(--primary)]">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
