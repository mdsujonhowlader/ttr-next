"use client";

import HeroTechBar from "@/components/site/HeroTechBar";
import HeroWorkbench from "@/components/site/HeroWorkbench";
import gsap from "gsap";
import {
  Activity,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Command,
  Cpu,
  ShieldCheck,
} from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef } from "react";

// Dynamically load the Three.js WebGL canvas off the critical LCP path
const HeroThreeCanvas = dynamic(
  () => import("@/components/site/HeroThreeCanvas"),
  { ssr: false }
);

const guarantees = [
  "Dedicated senior software engineers",
  "Weekly production releases",
  "Enterprise SLA & 24h response",
];

function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("ttr:open-command-palette"));
  }
}

export default function HeroSection({ content = null }) {
  const heroPill =
    content?.heroPill || "Enterprise software & AI engineering company";
  const heroBadge = content?.heroBadge || "Booking Q1 2027";
  const heroTitlePrimary =
    content?.heroTitlePrimary || "We engineer enterprise software";
  const heroTitleAccent =
    content?.heroTitleAccent || "that powers modern business.";
  const heroSubtitle = content?.heroSubtitle || "";
  const heroGuarantees =
    Array.isArray(content?.guarantees) && content.guarantees.length > 0
      ? content.guarantees
      : guarantees;

  const stageRef = useRef(null);
  const rectRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    rectRef.current = el.getBoundingClientRect();
    const ro = new ResizeObserver(() => {
      rectRef.current = el.getBoundingClientRect();
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // GSAP precision timeline entrance choreography — keeps LCP text visible (opacity: 1)
  // on initial SSR paint so LCP records immediately without waiting for JS hydration.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.fromTo(
        "[data-hero-badge]",
        { y: 10 },
        { y: 0, duration: 0.5 }
      )
        .fromTo(
          "[data-hero-word]",
          { y: 14 },
          { y: 0, duration: 0.6, stagger: 0.06 },
          "-=0.4"
        )
        .fromTo(
          "[data-hero-sub]",
          { y: 12 },
          { y: 0, duration: 0.55 },
          "-=0.45"
        )
        .fromTo(
          "[data-hero-cta]",
          { y: 12 },
          { y: 0, duration: 0.5 },
          "-=0.45"
        )
        .fromTo(
          "[data-hero-workbench]",
          { y: 18 },
          { y: 0, duration: 0.7 },
          "-=0.35"
        );
    }, stageRef);

    return () => ctx.revert();
  }, []);

  function handlePointerMove(e) {
    if (e.pointerType === "touch") return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) return;

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const el = stageRef.current;
      const rect = rectRef.current;
      if (!el || !rect || rect.width === 0 || rect.height === 0) return;
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--mouse-x", `${x.toFixed(2)}%`);
      el.style.setProperty("--mouse-y", `${y.toFixed(2)}%`);
    });
  }

  return (
    <section
      ref={stageRef}
      onPointerMove={handlePointerMove}
      className="hero-interactive-stage relative isolate flex flex-col overflow-hidden border-b"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Base subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none absolute inset-0 opacity-75"
      />

      {/* Pointer-reactive illuminated blueprint grid (interactive-content-reveal) */}
      <div
        aria-hidden="true"
        className="hero-reveal-layer pointer-events-none absolute inset-0"
      />

      {/* Ambient perceptual oklab aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 50% at 50% -6%, color-mix(in oklab, var(--primary) 22%, transparent), transparent 72%), radial-gradient(45% 42% at 84% 16%, color-mix(in oklab, var(--field-crest) 14%, transparent), transparent 66%), radial-gradient(42% 38% at 16% 22%, color-mix(in oklab, var(--field-hover) 11%, transparent), transparent 66%)",
        }}
      />

      {/* Three.js 3D Interactive Neural Cloud Architecture Core (code-split) */}
      <HeroThreeCanvas />

      {/* Floating ambient telemetry cards on desktop screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-20 mx-auto hidden max-w-[1380px] px-6 xl:block"
      >
        <div
          className="animate-float-slow absolute top-6 left-6 flex items-center gap-2.5 rounded-xl border px-3.5 py-2 backdrop-blur-md"
          style={{
            borderColor: "var(--border-strong)",
            background: "color-mix(in oklab, var(--card) 82%, transparent)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <span
            className="flex size-7 items-center justify-center rounded-lg"
            style={{
              background: "color-mix(in oklab, var(--primary) 16%, transparent)",
              color: "var(--primary)",
            }}
          >
            <Activity className="size-3.5" />
          </span>
          <div className="text-left">
            <p
              className="font-mono text-[0.65rem] uppercase tracking-wider"
              style={{ color: "var(--muted-foreground)" }}
            >
              Cloud Latency
            </p>
            <p
              className="font-mono text-xs font-semibold tabular-nums"
              style={{ color: "var(--foreground)" }}
            >
              38ms p95 · 99.98% SLA
            </p>
          </div>
        </div>

        <div
          className="animate-float-delayed absolute top-44 left-12 flex items-center gap-2.5 rounded-xl border px-3.5 py-2 backdrop-blur-md"
          style={{
            borderColor: "var(--border-strong)",
            background: "color-mix(in oklab, var(--card) 82%, transparent)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <span
            className="flex size-7 items-center justify-center rounded-lg"
            style={{
              background: "color-mix(in oklab, var(--field-crest) 16%, transparent)",
              color: "var(--field-crest)",
            }}
          >
            <Cpu className="size-3.5" />
          </span>
          <div className="text-left">
            <p
              className="font-mono text-[0.65rem] uppercase tracking-wider"
              style={{ color: "var(--muted-foreground)" }}
            >
              Core Web Vitals
            </p>
            <p
              className="font-mono text-xs font-semibold tabular-nums"
              style={{ color: "var(--foreground)" }}
            >
              99/100 · LCP 0.6s
            </p>
          </div>
        </div>

        <div
          className="animate-float-delayed absolute top-8 right-6 flex items-center gap-2.5 rounded-xl border px-3.5 py-2 backdrop-blur-md"
          style={{
            borderColor: "var(--border-strong)",
            background: "color-mix(in oklab, var(--card) 82%, transparent)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <span
            className="flex size-7 items-center justify-center rounded-lg"
            style={{
              background: "color-mix(in oklab, var(--field-hover) 18%, transparent)",
              color: "var(--field-hover)",
            }}
          >
            <Bot className="size-3.5" />
          </span>
          <div className="text-left">
            <p
              className="font-mono text-[0.65rem] uppercase tracking-wider"
              style={{ color: "var(--muted-foreground)" }}
            >
              AI Agent Engine
            </p>
            <p
              className="font-mono text-xs font-semibold"
              style={{ color: "var(--foreground)" }}
            >
              Multi-step eval verified
            </p>
          </div>
        </div>

        <div
          className="animate-float-slow absolute top-44 right-12 flex items-center gap-2.5 rounded-xl border px-3.5 py-2 backdrop-blur-md"
          style={{
            borderColor: "var(--border-strong)",
            background: "color-mix(in oklab, var(--card) 82%, transparent)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <span
            className="flex size-7 items-center justify-center rounded-lg"
            style={{
              background: "color-mix(in oklab, var(--primary) 16%, transparent)",
              color: "var(--primary)",
            }}
          >
            <ShieldCheck className="size-3.5" />
          </span>
          <div className="text-left">
            <p
              className="font-mono text-[0.65rem] uppercase tracking-wider"
              style={{ color: "var(--muted-foreground)" }}
            >
              Release Pipeline
            </p>
            <p
              className="font-mono text-xs font-semibold"
              style={{ color: "var(--foreground)" }}
            >
              Zero-downtime deploy ✓
            </p>
          </div>
        </div>
      </div>

      <div className="site-container relative z-10 flex flex-1 flex-col items-center pt-8 pb-12 text-center sm:pt-14 sm:pb-18">
        <div data-hero-badge className="max-w-full">
          <Link
            href="/contacts"
            className="group inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[0.7rem] backdrop-blur-md transition-colors duration-200 hover:border-[var(--primary)] sm:gap-2 sm:px-4 sm:text-xs"
            style={{
              borderColor:
                "color-mix(in oklab, var(--primary) 38%, var(--border-strong))",
              background: "color-mix(in oklab, var(--card) 85%, transparent)",
              color: "var(--muted-foreground)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <span
              className="blink-soft size-2 shrink-0 rounded-full"
              style={{ background: "var(--primary)" }}
              aria-hidden="true"
            />
            <span className="truncate" style={{ color: "var(--foreground)" }}>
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
        </div>

        <h1 className="mt-6 max-w-4xl font-sans text-[clamp(1.85rem,1.15rem+3.8vw,4.6rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:mt-7">
          <span data-hero-word className="text-gradient-hero inline">
            {heroTitlePrimary}
          </span>{" "}
          <span data-hero-word className="banded-text inline">
            {heroTitleAccent}
          </span>
        </h1>

        <p
          data-hero-sub
          className="mt-5 max-w-[60ch] font-sans text-sm leading-relaxed text-pretty sm:mt-6 sm:text-lg sm:leading-relaxed"
          style={{ color: "var(--muted-foreground)" }}
        >
          {heroSubtitle || (
            <>
              The Tech Resolver is a full-cycle software development company
              building{" "}
              <span style={{ color: "var(--foreground)" }} className="font-medium">
                custom web &amp; mobile platforms, autonomous AI workflows, and
                cloud infrastructure
              </span>{" "}
              for high-growth enterprises worldwide.
            </>
          )}
        </p>

        <div
          data-hero-cta
          className="mt-7 flex w-full flex-col items-stretch justify-center gap-2.5 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
        >
          <Link href="/contacts" className="btn-brand w-full px-6 py-3 text-[0.95rem] sm:w-auto">
            Start a project
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/projects" className="btn-ghost w-full px-6 py-3 text-[0.95rem] sm:w-auto">
            Explore our work
          </Link>
          <button
            type="button"
            onClick={openCommandPalette}
            className="hidden cursor-pointer items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 font-mono text-xs backdrop-blur-md transition-colors hover:border-[var(--primary)] hover:text-[var(--foreground)] sm:inline-flex"
            style={{
              borderColor: "var(--border-strong)",
              background: "color-mix(in oklab, var(--card) 75%, transparent)",
              color: "var(--muted-foreground)",
            }}
            aria-label="Open command menu"
          >
            <Command
              className="size-3.5"
              style={{ color: "var(--primary)" }}
              aria-hidden="true"
            />
            <span>Quick jump</span>
            <kbd
              className="rounded border px-1.5 py-0.5 text-[0.65rem]"
              style={{
                borderColor: "var(--border-strong)",
                background: "var(--muted)",
              }}
            >
              ⌘K
            </kbd>
          </button>
        </div>

        <ul
          data-hero-guarantees
          className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-sans text-xs sm:text-sm"
          style={{ color: "var(--muted-foreground)" }}
        >
          {heroGuarantees.map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <CheckCircle2
                className="size-3.5 shrink-0"
                style={{ color: "var(--primary)" }}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div data-hero-workbench className="w-full">
          <HeroWorkbench />
        </div>
      </div>

      <HeroTechBar />
    </section>
  );
}
