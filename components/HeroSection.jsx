"use client";

import { ArrowUpRight, CheckCircle2, ShieldCheck, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const defaultGuarantees = [
  "Dedicated senior engineering team",
  "Clear weekly progress & on-time delivery",
  "Built-in security & long-term support",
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

  return (
    <section
      className="relative isolate overflow-hidden border-b"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Subtle ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 15% 10%, color-mix(in oklab, var(--primary) 12%, transparent), transparent 70%), radial-gradient(50% 50% at 85% 20%, color-mix(in oklab, var(--field-crest) 8%, transparent), transparent 70%)",
        }}
      />

      <div className="site-container relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
          {/* Left: Clear business value proposition */}
          <div className="max-w-2xl">
            <Link
              href="/contacts"
              className="group inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors duration-200 hover:border-[var(--primary)]"
              style={{
                borderColor:
                  "color-mix(in oklab, var(--primary) 35%, var(--border-strong))",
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

            <h1 className="mt-6 font-sans text-[clamp(2.1rem,1.4rem+3.1vw,4rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance">
              <span className="text-gradient-hero">{heroTitlePrimary}</span>{" "}
              <span className="banded-text">{heroTitleAccent}</span>
            </h1>

            <p
              className="mt-5 max-w-[56ch] font-sans text-base leading-relaxed text-pretty sm:text-lg"
              style={{ color: "var(--muted-foreground)" }}
            >
              {heroSubtitle}
            </p>

            {/* Clear dual CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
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

            {/* Plain-English business guarantees */}
            <ul className="mt-8 grid gap-2.5 sm:grid-cols-3">
              {heroGuarantees.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 font-sans text-xs leading-snug sm:text-[0.82rem]"
                  style={{ color: "var(--muted-foreground)" }}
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

          {/* Right: Clean Square Visual Banner with full-card hover expand */}
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="group relative aspect-square overflow-hidden rounded-3xl border"
              style={{
                borderColor: "var(--border-strong)",
                background: "var(--card)",
                boxShadow: "var(--shadow-elevated)",
              }}
            >
              <Image
                src="/developer-team.jpg"
                alt="The Tech Resolver team collaborating on client software products"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(to top, rgba(9, 9, 11, 0.88) 0%, rgba(9, 9, 11, 0.35) 45%, rgba(9, 9, 11, 0.08) 100%)",
                }}
              />

              {/* Top pill */}
              <div className="absolute top-5 left-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 backdrop-blur-md">
                <ShieldCheck className="size-3.5 text-emerald-400" aria-hidden="true" />
                <span className="font-mono text-[0.68rem] tracking-wider text-white uppercase">
                  Web · Mobile · Cloud · AI
                </span>
              </div>

              {/* Bottom summary card */}
              <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/15 bg-black/60 p-4 backdrop-blur-md sm:p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-sans text-sm font-semibold text-white sm:text-base">
                      Your Long-Term Technology Partner
                    </p>
                    <p className="mt-1 font-sans text-xs text-zinc-300">
                      From first strategy call to launch, security, and scale.
                    </p>
                  </div>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-300">
                    <Users className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-3">
                  <div>
                    <p className="font-sans text-lg font-semibold text-emerald-400 tabular-nums">
                      40+
                    </p>
                    <p className="font-mono text-[0.65rem] tracking-wider text-zinc-300 uppercase">
                      Products Shipped
                    </p>
                  </div>
                  <div>
                    <p className="font-sans text-lg font-semibold text-white tabular-nums">
                      98%
                    </p>
                    <p className="font-mono text-[0.65rem] tracking-wider text-zinc-300 uppercase">
                      Client Retention
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
