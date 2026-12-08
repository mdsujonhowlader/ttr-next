"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Layers,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const defaultGuarantees = [
  "Dedicated senior engineering team",
  "Clear weekly progress & on-time delivery",
  "Built-in security & long-term support",
];

const SHOWCASE_PANELS = [
  {
    id: "web-platforms",
    num: "01",
    tag: "Web & Mobile",
    shortTitle: "Web & Apps",
    title: "Websites & Apps Customers Love",
    summary:
      "Fast, modern websites, e-commerce stores, and mobile apps engineered to convert visitors into loyal customers.",
    metric: "2.4x faster load & higher conversion",
    image: "/products/billing.webp",
    href: "/services",
    icon: Globe2,
  },
  {
    id: "business-systems",
    num: "02",
    tag: "Operations",
    shortTitle: "Business Systems",
    title: "One Smart Platform for Your Whole Team",
    summary:
      "Replace messy spreadsheets with custom dashboards for inventory, billing, scheduling, and daily operations.",
    metric: "Built around your exact workflow",
    image: "/products/stock-management.webp",
    href: "/projects",
    icon: Layers,
  },
  {
    id: "todays-world",
    num: "03",
    tag: "Today's World",
    shortTitle: "AI & Growth",
    title: "Practical AI & Modern Automation",
    summary:
      "Stay ahead in today's digital world with smart automation that eliminates repetitive work and saves hours every week.",
    metric: "15+ hrs saved per team weekly",
    image: "/home/todays-world.jpg",
    href: "/services",
    icon: Sparkles,
  },
  {
    id: "security",
    num: "04",
    tag: "Security First",
    shortTitle: "Security",
    title: "Vault-Grade Security & 99.98% Uptime",
    summary:
      "End-to-end encryption, role-based access, and daily cloud backups — protecting your data and customer trust 24/7.",
    metric: "Protected from day one",
    image: "/home/enterprise-security.jpg",
    href: "/contacts",
    icon: ShieldCheck,
  },
];

const TRUST_AVATARS = [
  { src: "/teams/tanvir.jpg", alt: "Founder" },
  { src: "/teams/sujon.jpg", alt: "CTO" },
  { src: "/review/jhon.jpg", alt: "Client" },
  { src: "/review/samanta.jpg", alt: "Client" },
];

export default function HeroSection({ content = null }) {
  const heroPill =
    content?.heroPill || "Software Development & Digital Partner";
  const heroBadge = content?.heroBadge || "Booking Q1 2027";
  const heroTitlePrimary =
    content?.heroTitlePrimary || "We build reliable software";
  const heroTitleAccent =
    content?.heroTitleAccent || "that grows your business.";
  const heroSubtitle =
    content?.heroSubtitle ||
    "We help businesses turn ideas into fast, secure websites, mobile apps, custom platforms, and practical AI tools — designed for real customers and built to last.";
  const heroGuarantees =
    Array.isArray(content?.guarantees) && content.guarantees.length > 0
      ? content.guarantees
      : defaultGuarantees;

  const [activeId, setActiveId] = useState(SHOWCASE_PANELS[0].id);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);

  // Gentle auto-rotation across the 4 visual blades (pauses on hover or reduced-motion)
  useEffect(() => {
    if (paused || hovering) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveId((current) => {
        const idx = SHOWCASE_PANELS.findIndex((p) => p.id === current);
        return SHOWCASE_PANELS[(idx + 1) % SHOWCASE_PANELS.length].id;
      });
    }, 5200);

    return () => window.clearInterval(timer);
  }, [paused, hovering]);

  return (
    <section
      className="relative isolate overflow-hidden border-b"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Subtle editorial ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 45% at 20% 0%, color-mix(in oklab, var(--primary) 14%, transparent), transparent 70%), radial-gradient(50% 45% at 85% 15%, color-mix(in oklab, var(--field-crest) 10%, transparent), transparent 70%)",
        }}
      />

      <div className="site-container relative z-10 py-12 sm:py-16 lg:py-20">
        {/* Top Editorial Row: Bold Headline + Clear Action & Trust */}
        <div className="grid items-end gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          <div>
            <Link
              href="/contacts"
              className="group inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors duration-200 hover:border-[var(--primary)]"
              style={{
                borderColor:
                  "color-mix(in oklab, var(--primary) 38%, var(--border-strong))",
                background: "color-mix(in oklab, var(--card) 85%, transparent)",
                color: "var(--muted-foreground)",
              }}
            >
              <span
                className="blink-soft size-2 shrink-0 rounded-full"
                style={{ background: "var(--primary)" }}
                aria-hidden="true"
              />
              <span className="font-medium" style={{ color: "var(--foreground)" }}>
                {heroPill}
              </span>
              <span className="hidden opacity-40 sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline">{heroBadge}</span>
              <ArrowUpRight
                className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: "var(--primary)" }}
                aria-hidden="true"
              />
            </Link>

            <h1 className="mt-5 font-sans text-[clamp(2.25rem,1.4rem+3.4vw,4.35rem)] leading-[1.04] font-semibold tracking-[-0.038em] text-balance">
              <span className="text-gradient-hero">{heroTitlePrimary}</span>{" "}
              <span className="banded-text">{heroTitleAccent}</span>
            </h1>
          </div>

          <div className="space-y-6">
            <p
              className="font-sans text-base leading-relaxed text-pretty sm:text-[1.05rem]"
              style={{ color: "var(--muted-foreground)" }}
            >
              {heroSubtitle}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/contacts"
                className="btn-brand px-6 py-3.5 text-sm sm:text-[0.95rem]"
              >
                Start Your Project
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="btn-ghost px-6 py-3.5 text-sm sm:text-[0.95rem]"
              >
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>

        {/* Centerpiece: Interactive Expanding 4-Blade Visual Showcase */}
        <div
          className="mt-10 sm:mt-12"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          {/* Mobile quick selector pills */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5 lg:hidden">
              {SHOWCASE_PANELS.map((panel) => {
                const isActive = panel.id === activeId;
                return (
                  <button
                    key={panel.id}
                    type="button"
                    onClick={() => setActiveId(panel.id)}
                    className="cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[0.7rem] font-medium transition-colors"
                    style={{
                      borderColor: isActive
                        ? "var(--primary)"
                        : "var(--border-strong)",
                      background: isActive
                        ? "color-mix(in oklab, var(--primary) 16%, var(--card))"
                        : "var(--card)",
                      color: isActive
                        ? "var(--primary)"
                        : "var(--muted-foreground)",
                    }}
                  >
                    {panel.num} · {panel.shortTitle}
                  </button>
                );
              })}
            </div>

            <p
              className="hidden font-mono text-xs lg:block"
              style={{ color: "var(--muted-foreground)" }}
            >
              Hover or click any panel to explore what we build for your business
            </p>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume showcase rotation" : "Pause showcase rotation"}
              className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.7rem] transition-colors hover:border-[var(--primary)] hover:text-[var(--foreground)]"
              style={{
                borderColor: "var(--border-strong)",
                background: "var(--card)",
                color: "var(--muted-foreground)",
              }}
            >
              {paused ? (
                <>
                  <Play className="size-3" aria-hidden="true" />
                  Play
                </>
              ) : (
                <>
                  <Pause className="size-3" aria-hidden="true" />
                  Pause
                </>
              )}
            </button>
          </div>

          {/* Desktop: 4 Horizontal Expanding Accordion Blades | Mobile: Active Featured Card */}
          <div className="flex flex-col gap-3 lg:h-[450px] lg:flex-row">
            {SHOWCASE_PANELS.map((panel, index) => {
              const Icon = panel.icon;
              const isActive = panel.id === activeId;

              return (
                <div
                  key={panel.id}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  onMouseEnter={() => setActiveId(panel.id)}
                  onFocus={() => setActiveId(panel.id)}
                  onClick={() => setActiveId(panel.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(panel.id);
                    }
                  }}
                  className={`group relative cursor-pointer overflow-hidden rounded-3xl border transition-[flex-grow,border-color,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isActive
                      ? "h-[380px] sm:h-[420px] lg:h-full lg:flex-[3.4]"
                      : "hidden lg:flex lg:h-full lg:flex-[0.85]"
                  }`}
                  style={{
                    borderColor: isActive
                      ? "color-mix(in oklab, var(--primary) 55%, var(--border-strong))"
                      : "var(--border-strong)",
                    background: "var(--card)",
                    boxShadow: isActive ? "var(--shadow-elevated)" : "var(--shadow-card)",
                    outlineColor: "var(--ring)",
                  }}
                >
                  {/* Full-bleed expanding visual */}
                  <Image
                    src={panel.image}
                    alt={panel.title}
                    fill
                    priority={index === 0}
                    fetchPriority={index === 0 ? "high" : undefined}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className={`object-cover transition-transform duration-700 ease-out ${
                      isActive
                        ? "scale-105 group-hover:scale-110"
                        : "scale-100 brightness-75 saturate-75 group-hover:brightness-90"
                    }`}
                  />

                  {/* Scrim overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{
                      background: isActive
                        ? "linear-gradient(to top, rgba(9, 9, 11, 0.94) 0%, rgba(9, 9, 11, 0.48) 48%, rgba(9, 9, 11, 0.16) 100%)"
                        : "linear-gradient(to top, rgba(9, 9, 11, 0.92) 0%, rgba(9, 9, 11, 0.55) 60%, rgba(9, 9, 11, 0.35) 100%)",
                    }}
                  />

                  {/* Active expanded content */}
                  {isActive ? (
                    <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-black/55 px-3.5 py-1.5 font-mono text-[0.7rem] tracking-wider text-emerald-300 uppercase backdrop-blur-md">
                          <Icon className="size-3.5" aria-hidden="true" />
                          {panel.tag}
                        </span>
                        <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-xs text-zinc-200 backdrop-blur-md">
                          {panel.num} / 04
                        </span>
                      </div>

                      <div className="max-w-xl space-y-3">
                        <p className="font-mono text-xs font-medium text-emerald-300">
                          {panel.metric}
                        </p>
                        <h2 className="font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                          {panel.title}
                        </h2>
                        <p className="font-sans text-sm leading-relaxed text-zinc-200 sm:text-[0.95rem]">
                          {panel.summary}
                        </p>
                        <div className="pt-2">
                          <Link
                            href={panel.href}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400 px-4 py-2 font-sans text-xs font-semibold text-zinc-950 transition-transform duration-200 hover:scale-[1.02]"
                          >
                            Explore {panel.shortTitle}
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Collapsed vertical blade label (Desktop) */
                    <div className="relative z-10 flex h-full w-full flex-col items-center justify-between py-6 px-3 text-center">
                      <span className="flex size-10 items-center justify-center rounded-xl border border-white/15 bg-black/50 text-emerald-300 backdrop-blur-md">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span
                        className="font-sans text-sm font-semibold tracking-wide text-white [writing-mode:vertical-rl] rotate-180"
                      >
                        {panel.shortTitle}
                      </span>
                      <span className="font-mono text-xs text-zinc-300">
                        {panel.num}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Human Trust Bar */}
        <div
          className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border p-4 sm:flex-row sm:items-center sm:px-6"
          style={{
            borderColor: "var(--border)",
            background: "color-mix(in oklab, var(--card) 75%, transparent)",
          }}
        >
          <div className="flex items-center gap-3.5">
            <div className="flex -space-x-2.5">
              {TRUST_AVATARS.map((avatar) => (
                <Image
                  key={avatar.src}
                  src={avatar.src}
                  alt={avatar.alt}
                  width={36}
                  height={36}
                  className="size-9 rounded-full border-2 object-cover"
                  style={{ borderColor: "var(--card)" }}
                />
              ))}
            </div>
            <div>
              <p
                className="font-sans text-sm font-semibold"
                style={{ color: "var(--foreground)" }}
              >
                Trusted by 40+ growing businesses worldwide
              </p>
              <p
                className="font-mono text-[0.7rem]"
                style={{ color: "var(--muted-foreground)" }}
              >
                98% client retention · Direct access to senior engineers
              </p>
            </div>
          </div>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {heroGuarantees.map((item) => (
              <li
                key={item}
                className="flex items-center gap-1.5 font-sans text-xs"
                style={{ color: "var(--muted-foreground)" }}
              >
                <CheckCircle2
                  className="size-3.5 shrink-0"
                  style={{ color: "var(--primary)" }}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
