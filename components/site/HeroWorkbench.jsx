"use client";

import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Pause,
  Play,
  Sparkles,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

import SpotlightCard from "./SpotlightCard";

const tracks = [
  {
    id: "product",
    code: "01",
    label: "Product Engineering",
    icon: Layers,
    headline: "Full-stack SaaS & web platforms built to last.",
    summary:
      "We take ambitious products from zero to production with resilient data models, silky React/Next.js interfaces, and disciplined weekly shipping.",
    metrics: [
      { label: "Target LCP", value: "0.6s" },
      { label: "Release cadence", value: "Weekly" },
      { label: "Code ownership", value: "100%" },
    ],
    pipeline: [
      { step: "Architecture", status: "Typed API & schema contracts", latency: "14ms", state: "verified" },
      { step: "Interface", status: "Accessible design system & physics motion", latency: "60fps", state: "verified" },
      { step: "Production", status: "Zero-downtime CI/CD & edge observability", latency: "99.98%", state: "active" },
    ],
    codeSnippet: [
      "export async function deployRelease(build) {",
      "  const edge = await cluster.verify({ cwv: 99 });",
      "  return edge.promote({ zeroDowntime: true });",
      "}",
    ],
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Tailwind v4"],
    href: "/services",
  },
  {
    id: "ai",
    code: "02",
    label: "AI & Agent Systems",
    icon: Bot,
    headline: "Practical AI workflows that actually earn trust.",
    summary:
      "From retrieval pipelines and domain copilots to multi-step tool-using agents, we ship measurable automation with guardrails and evals.",
    metrics: [
      { label: "First token", value: "110ms" },
      { label: "Evaluation", value: "99.4%" },
      { label: "Guardrails", value: "Strict" },
    ],
    pipeline: [
      { step: "Context Engine", status: "Hybrid vector + structured tool routing", latency: "22ms", state: "verified" },
      { step: "Agent Loop", status: "Deterministic schema & human-in-the-loop", latency: "Verified", state: "verified" },
      { step: "Telemetry", status: "Real-time cost, latency & accuracy evals", latency: "Live", state: "active" },
    ],
    codeSnippet: [
      "const agent = createEnterpriseAgent({",
      "  tools: [searchDocs, queryDatabase, triggerWorkflow],",
      "  guardrails: { schemaStrict: true, evalThreshold: 0.98 },",
      "});",
    ],
    stack: ["LLM APIs", "Tool Calling", "Go", "Vector Search"],
    href: "/projects",
  },
  {
    id: "cloud",
    code: "03",
    label: "Cloud & Scale",
    icon: Cpu,
    headline: "High-throughput backends engineered for real traffic.",
    summary:
      "Low-latency APIs, containerized infrastructure, and battle-tested databases designed so launches stay calm when demand spikes.",
    metrics: [
      { label: "Availability", value: "99.98%" },
      { label: "API p95", value: "38ms" },
      { label: "Security", value: "Hardened" },
    ],
    pipeline: [
      { step: "Core Services", status: "Concurrent Go & Node event workers", latency: "38ms", state: "verified" },
      { step: "Data Layer", status: "Replicated PostgreSQL & MongoDB clusters", latency: "0-loss", state: "verified" },
      { step: "Edge Delivery", status: "Multi-region Docker, AWS & CDN cache", latency: "Global", state: "active" },
    ],
    codeSnippet: [
      "func (s *Cluster) ScalePool(ctx context.Context) error {",
      "  return s.Replicate(ctx, WithMultiRegion(\"iad1\", \"sin1\"))",
      "}",
    ],
    stack: ["Go", "Docker", "AWS", "MongoDB"],
    href: "/services",
  },
  {
    id: "growth",
    code: "04",
    label: "Design & Growth",
    icon: TrendingUp,
    headline: "Category-leading craft paired with measurable demand.",
    summary:
      "We align brand identity, conversion-engineered landing pages, technical SEO, and paid acquisition so great software finds its market.",
    metrics: [
      { label: "CWV Score", value: "99 / 100" },
      { label: "ROI Lift", value: "+200%" },
      { label: "Iteration", value: "Weekly" },
    ],
    pipeline: [
      { step: "Design System", status: "Tokenized UI kits & interactive prototypes", latency: "WCAG AA+", state: "verified" },
      { step: "Technical SEO", status: "Semantic schema & sub-second page loads", latency: "Rank #1", state: "verified" },
      { step: "Acquisition", status: "Full-funnel attribution & conversion loops", latency: "+200% ROI", state: "active" },
    ],
    codeSnippet: [
      "trackConversion({ funnel: \"enterprise-brief\",",
      "  lcpMs: 580, attribution: \"organic-search\",",
      "  status: \"qualified-pipeline\"",
      "});",
    ],
    stack: ["Design Systems", "Technical SEO", "Analytics", "CRO"],
    href: "/digitalmarketing",
  },
];

export default function HeroWorkbench() {
  const [activeId, setActiveId] = useState("product");
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const activeIndex = tracks.findIndex((t) => t.id === activeId);
  const active = tracks[activeIndex] || tracks[0];
  const ActiveIcon = active.icon;

  useEffect(() => {
    if (paused || hovering || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveId((current) => {
        const idx = tracks.findIndex((t) => t.id === current);
        return tracks[(idx + 1) % tracks.length].id;
      });
    }, 5200);
    return () => clearInterval(timer);
  }, [paused, hovering, prefersReducedMotion]);

  return (
    <SpotlightCard
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className="border-beam mx-auto mt-10 w-full max-w-5xl rounded-2xl text-left sm:mt-12"
      style={{
        borderColor: "var(--border-strong)",
        boxShadow: "var(--shadow-elevated)",
      }}
    >
      {/* Window chrome bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6"
        style={{
          borderColor: "var(--border)",
          background: "color-mix(in oklab, var(--muted) 65%, var(--card))",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full opacity-80" style={{ background: "var(--field-dim)" }} />
            <span className="size-2.5 rounded-full opacity-80" style={{ background: "var(--field-mid)" }} />
            <span className="size-2.5 rounded-full opacity-80" style={{ background: "var(--primary)" }} />
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
            <Terminal className="size-3.5" style={{ color: "var(--primary)" }} aria-hidden="true" />
            cloud.thetechresolver / live-architecture
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play live capability cycle" : "Pause live capability cycle"}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] transition-colors hover:border-[var(--primary)] hover:text-[var(--foreground)]"
            style={{
              borderColor: "var(--border-strong)",
              color: "var(--muted-foreground)",
            }}
          >
            {paused ? (
              <>
                <Play className="size-2.5" aria-hidden="true" />
                Play
              </>
            ) : (
              <>
                <Pause className="size-2.5" aria-hidden="true" />
                Auto
              </>
            )}
          </button>

          <span
            className="hidden items-center gap-2 rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] sm:inline-flex"
            style={{ borderColor: "var(--border-strong)", color: "var(--muted-foreground)" }}
          >
            <span className="blink-soft size-1.5 rounded-full" style={{ background: "var(--primary)" }} aria-hidden="true" />
            Interactive blueprint
          </span>
        </div>
      </div>

      {/* Capability selector tabs */}
      <div
        role="tablist"
        aria-label="Software engineering capabilities"
        className="no-scrollbar flex gap-1.5 overflow-x-auto border-b p-2 sm:p-3"
        style={{ borderColor: "var(--border)" }}
      >
        {tracks.map((track) => {
          const Icon = track.icon;
          const isSelected = track.id === active.id;

          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(track.id)}
              className="relative flex shrink-0 cursor-pointer items-center gap-2 overflow-hidden rounded-xl px-3.5 py-2 font-sans text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm"
              style={{
                color: isSelected ? "var(--foreground)" : "var(--muted-foreground)",
                outlineColor: "var(--ring)",
              }}
            >
              {isSelected ? (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : "hero-workbench-tab"}
                  transition={{ type: "spring", bounce: 0.18, duration: 0.45 }}
                  className="absolute inset-0 rounded-xl border"
                  style={{
                    borderColor: "color-mix(in oklab, var(--primary) 42%, var(--border-strong))",
                    background: "color-mix(in oklab, var(--primary) 12%, var(--muted))",
                  }}
                />
              ) : null}
              <Icon
                className="relative z-10 size-4"
                style={{ color: isSelected ? "var(--primary)" : "var(--muted-foreground)" }}
                aria-hidden="true"
              />
              <span className="relative z-10">{track.label}</span>
              <span className="relative z-10 hidden font-mono text-[0.65rem] opacity-70 sm:inline">
                {track.code}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated active capability panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          role="tabpanel"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-6 p-4 sm:p-6 md:grid-cols-[1.12fr_1fr] lg:gap-8 lg:p-7"
        >
          <div className="flex min-w-0 flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs" style={{ color: "var(--primary)" }}>
                <ActiveIcon className="size-4" aria-hidden="true" />
                <span>Track {active.code} · {active.label}</span>
              </div>

              <h2
                className="mt-3 font-sans text-xl font-semibold tracking-tight text-balance sm:text-2xl"
                style={{ color: "var(--foreground)" }}
              >
                {active.headline}
              </h2>

              <p
                className="mt-3 font-sans text-sm leading-relaxed text-pretty sm:text-[0.95rem]"
                style={{ color: "var(--muted-foreground)" }}
              >
                {active.summary}
              </p>

              {/* Live code blueprint block */}
              <div
                className="mt-5 overflow-hidden rounded-xl border p-3.5 font-mono text-xs"
                style={{
                  borderColor: "var(--border)",
                  background: "color-mix(in oklab, var(--background) 85%, var(--muted))",
                }}
              >
                <div className="mb-2 flex items-center justify-between text-[0.68rem]" style={{ color: "var(--muted-foreground)" }}>
                  <span className="inline-flex items-center gap-1.5">
                    <Code2 className="size-3.5" style={{ color: "var(--field-crest)" }} aria-hidden="true" />
                    runtime.ts
                  </span>
                  <span style={{ color: "var(--primary)" }}>● compiled</span>
                </div>
                <pre className="overflow-x-auto leading-relaxed" style={{ color: "var(--foreground)" }}>
                  <code>
                    {active.codeSnippet.map((line, i) => (
                      <div key={i} className="flex gap-3">
                        <span className="select-none opacity-40">{i + 1}</span>
                        <span>{line}</span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>
            </div>

            <div className="mt-5">
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {active.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border p-3"
                    style={{
                      borderColor: "var(--border)",
                      background: "color-mix(in oklab, var(--muted) 50%, transparent)",
                    }}
                  >
                    <p
                      className="font-sans text-base font-semibold tracking-tight tabular-nums sm:text-lg"
                      style={{ color: "var(--foreground)" }}
                    >
                      {metric.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[0.65rem] uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {active.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border px-2.5 py-1 font-mono text-[0.7rem]"
                      style={{
                        borderColor: "var(--border)",
                        background: "var(--background)",
                        color: "var(--muted-foreground)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={active.href}
                  className="inline-flex items-center gap-1 font-sans text-xs font-medium transition-colors hover:underline"
                  style={{ color: "var(--primary)" }}
                >
                  Explore track
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right side: live studio architecture blueprint */}
          <div
            className="flex min-w-0 flex-col justify-between rounded-xl border p-4 sm:p-5"
            style={{
              borderColor: "var(--border)",
              background: "color-mix(in oklab, var(--background) 78%, var(--muted))",
            }}
          >
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--border)" }}>
              <span className="label-mono">Delivery pipeline</span>
              <span className="inline-flex items-center gap-1 font-mono text-[0.68rem]" style={{ color: "var(--primary)" }}>
                <Sparkles className="size-3" aria-hidden="true" />
                Live telemetry
              </span>
            </div>

            <div className="my-4 space-y-3">
              {active.pipeline.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.07 }}
                  className="flex items-start gap-3 rounded-xl border p-3.5"
                  style={{
                    borderColor:
                      item.state === "active"
                        ? "color-mix(in oklab, var(--primary) 40%, var(--border))"
                        : "var(--border)",
                    background: "var(--card)",
                  }}
                >
                  <span
                    className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[0.65rem] font-medium"
                    style={{
                      background:
                        item.state === "active"
                          ? "color-mix(in oklab, var(--primary) 18%, transparent)"
                          : "var(--muted)",
                      color: item.state === "active" ? "var(--primary)" : "var(--muted-foreground)",
                    }}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-sans text-sm font-medium" style={{ color: "var(--foreground)" }}>
                        {item.step}
                      </p>
                      <div className="flex items-center gap-2">
                        <span
                          className="rounded border px-1.5 py-0.5 font-mono text-[0.62rem] tabular-nums"
                          style={{
                            borderColor: "var(--border)",
                            background: "var(--muted)",
                            color: item.state === "active" ? "var(--primary)" : "var(--muted-foreground)",
                          }}
                        >
                          {item.latency}
                        </span>
                        <CheckCircle2
                          className="size-3.5 shrink-0"
                          style={{
                            color: item.state === "active" ? "var(--primary)" : "var(--muted-foreground)",
                          }}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                    <p className="mt-0.5 font-sans text-xs" style={{ color: "var(--muted-foreground)" }}>
                      {item.status}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div
              className="flex items-center justify-between border-t pt-3 font-mono text-[0.7rem]"
              style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}
            >
              <span>Dedicated senior engineering teams</span>
              <span style={{ color: "var(--primary)" }}>Production-grade SLA</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </SpotlightCard>
  );
}
