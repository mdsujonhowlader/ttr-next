"use client";

import HeroTechBar from "@/components/site/HeroTechBar";
import HeroWorkbench from "@/components/site/HeroWorkbench";
import {
  Activity,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Command,
  Cpu,
  ShieldCheck,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";

const guarantees = [
  "Direct senior engineers",
  "Weekly production drops",
  "24h response SLA",
];

function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("ttr:open-command-palette"));
  }
}

export default function HeroSection() {
  const stageRef = useRef(null);
  const rectRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    rectRef.current = el.getBoundingClientRect();
    const ro = new ResizeObserver(() => {
      rectRef.current = el.getBoundingClientRect();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  function handlePointerMove(e) {
    if (e.pointerType === "touch") return;
    const el = stageRef.current;
    const rect = rectRef.current || el?.getBoundingClientRect();
    if (!el || !rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mouse-x", `${x.toFixed(2)}%`);
    el.style.setProperty("--mouse-y", `${y.toFixed(2)}%`);
  }

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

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
        className="studio-grid-bg pointer-events-none absolute inset-0 opacity-80"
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

      {/* Floating ambient telemetry cards on wide screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 mx-auto hidden max-w-[1380px] px-6 xl:block"
      >
        <div className="animate-float-slow absolute top-6 left-6 flex items-center gap-2.5 rounded-xl border px-3.5 py-2 backdrop-blur-md" style={{ borderColor: "var(--border-strong)", background: "color-mix(in oklab, var(--card) 82%, transparent)", boxShadow: "var(--shadow-card)" }}>
          <span className="flex size-7 items-center justify-center rounded-lg" style={{ background: "color-mix(in oklab, var(--primary) 16%, transparent)", color: "var(--primary)" }}>
            <Activity className="size-3.5" />
          </span>
          <div className="text-left">
            <p className="font-mono text-[0.65rem] uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Edge Latency</p>
            <p className="font-mono text-xs font-semibold tabular-nums" style={{ color: "var(--foreground)" }}>38ms p95 · 99.98% SLA</p>
          </div>
        </div>

        <div className="animate-float-delayed absolute top-44 left-12 flex items-center gap-2.5 rounded-xl border px-3.5 py-2 backdrop-blur-md" style={{ borderColor: "var(--border-strong)", background: "color-mix(in oklab, var(--card) 82%, transparent)", boxShadow: "var(--shadow-card)" }}>
          <span className="flex size-7 items-center justify-center rounded-lg" style={{ background: "color-mix(in oklab, var(--field-crest) 16%, transparent)", color: "var(--field-crest)" }}>
            <Cpu className="size-3.5" />
          </span>
          <div className="text-left">
            <p className="font-mono text-[0.65rem] uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Core Web Vitals</p>
            <p className="font-mono text-xs font-semibold tabular-nums" style={{ color: "var(--foreground)" }}>99/100 · LCP 0.6s</p>
          </div>
        </div>

        <div className="animate-float-delayed absolute top-8 right-6 flex items-center gap-2.5 rounded-xl border px-3.5 py-2 backdrop-blur-md" style={{ borderColor: "var(--border-strong)", background: "color-mix(in oklab, var(--card) 82%, transparent)", boxShadow: "var(--shadow-card)" }}>
          <span className="flex size-7 items-center justify-center rounded-lg" style={{ background: "color-mix(in oklab, var(--field-hover) 18%, transparent)", color: "var(--field-hover)" }}>
            <Bot className="size-3.5" />
          </span>
          <div className="text-left">
            <p className="font-mono text-[0.65rem] uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Agent Runtime</p>
            <p className="font-mono text-xs font-semibold" style={{ color: "var(--foreground)" }}>Multi-step eval verified</p>
          </div>
        </div>

        <div className="animate-float-slow absolute top-44 right-12 flex items-center gap-2.5 rounded-xl border px-3.5 py-2 backdrop-blur-md" style={{ borderColor: "var(--border-strong)", background: "color-mix(in oklab, var(--card) 82%, transparent)", boxShadow: "var(--shadow-card)" }}>
          <span className="flex size-7 items-center justify-center rounded-lg" style={{ background: "color-mix(in oklab, var(--primary) 16%, transparent)", color: "var(--primary)" }}>
            <ShieldCheck className="size-3.5" />
          </span>
          <div className="text-left">
            <p className="font-mono text-[0.65rem] uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Release Pipeline</p>
            <p className="font-mono text-xs font-semibold" style={{ color: "var(--foreground)" }}>Zero-downtime deploy ✓</p>
          </div>
        </div>
      </div>

      <div className="site-container relative flex flex-1 flex-col items-center pt-12 pb-14 text-center sm:pt-16 sm:pb-20">
        <motion.div
          initial="hidden"
          animate="visible"
          custom={0}
          variants={itemVariants}
        >
          <Link
            href="/contacts"
            className="group inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs transition-colors duration-200 hover:border-[var(--primary)]"
            style={{
              borderColor: "color-mix(in oklab, var(--primary) 38%, var(--border-strong))",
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
            <span style={{ color: "var(--foreground)" }}>Available for new projects</span>
            <span className="hidden opacity-40 sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline">Booking Q1 2027</span>
            <ArrowUpRight
              className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ color: "var(--primary)" }}
              aria-hidden="true"
            />
          </Link>
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          custom={0.08}
          variants={itemVariants}
          className="mt-7 max-w-4xl font-sans text-[clamp(2.5rem,1.45rem+4.2vw,4.85rem)] leading-[1.03] font-semibold tracking-[-0.045em] text-balance"
        >
          <span className="text-gradient-hero">We engineer digital products</span>{" "}
          <span className="banded-text">that define categories.</span>
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          custom={0.16}
          variants={itemVariants}
          className="mt-6 max-w-[58ch] font-sans text-base leading-relaxed text-pretty sm:text-lg sm:leading-relaxed"
          style={{ color: "var(--muted-foreground)" }}
        >
          The Tech Resolver is a senior product studio crafting{" "}
          <span style={{ color: "var(--foreground)" }} className="font-medium">
            AI-native software, high-velocity web platforms, and scalable growth systems
          </span>{" "}
          for ambitious founders and product teams.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={0.24}
          variants={itemVariants}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link href="/contacts" className="btn-brand px-6 py-3 text-[0.95rem]">
            Start a project
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/projects" className="btn-ghost px-6 py-3 text-[0.95rem]">
            Explore our work
          </Link>
          <button
            type="button"
            onClick={openCommandPalette}
            className="hidden cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2.5 font-mono text-xs transition-colors hover:border-[var(--primary)] hover:text-[var(--foreground)] sm:inline-flex"
            style={{
              borderColor: "var(--border-strong)",
              background: "color-mix(in oklab, var(--card) 65%, transparent)",
              color: "var(--muted-foreground)",
            }}
            aria-label="Open command menu"
          >
            <Command className="size-3.5" style={{ color: "var(--primary)" }} aria-hidden="true" />
            <span>Quick jump</span>
            <kbd
              className="rounded border px-1.5 py-0.5 text-[0.65rem]"
              style={{ borderColor: "var(--border-strong)", background: "var(--muted)" }}
            >
              ⌘K
            </kbd>
          </button>
        </motion.div>

        <motion.ul
          initial="hidden"
          animate="visible"
          custom={0.3}
          variants={itemVariants}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-sans text-xs sm:text-sm"
          style={{ color: "var(--muted-foreground)" }}
        >
          {guarantees.map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <CheckCircle2
                className="size-3.5 shrink-0"
                style={{ color: "var(--primary)" }}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </motion.ul>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={0.36}
          variants={itemVariants}
          className="w-full"
        >
          <HeroWorkbench />
        </motion.div>
      </div>

      <HeroTechBar />
    </section>
  );
}
