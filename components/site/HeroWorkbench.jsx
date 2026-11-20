"use client";

import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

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
      { label: "Target LCP", value: "< 1.1s" },
      { label: "Release cadence", value: "Weekly" },
      { label: "Code ownership", value: "100%" },
    ],
    pipeline: [
      { step: "Architecture", status: "Typed API & schema contracts", state: "verified" },
      { step: "Interface", status: "Accessible design system & motion", state: "verified" },
      { step: "Production", status: "Zero-downtime CI/CD & observability", state: "active" },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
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
      { label: "Streaming UX", value: "Real-time" },
      { label: "Evaluation", value: "Automated" },
      { label: "Guardrails", value: "Built-in" },
    ],
    pipeline: [
      { step: "Context Engine", status: "Structured retrieval & tool routing", state: "verified" },
      { step: "Agent Loop", status: "Deterministic fallbacks & human approval", state: "verified" },
      { step: "Telemetry", status: "Latency, cost & accuracy dashboards", state: "active" },
    ],
    stack: ["LLM APIs", "Node.js", "Go", "Vector Search"],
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
      { label: "Availability", value: "99.95%" },
      { label: "API p95", value: "< 85ms" },
      { label: "Security", value: "Hardened" },
    ],
    pipeline: [
      { step: "Core Services", status: "Go / Node microservices & queues", state: "verified" },
      { step: "Data Layer", status: "Indexed MongoDB & PostgreSQL clusters", state: "verified" },
      { step: "Edge Delivery", status: "AWS, Docker & global caching", state: "active" },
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
      { label: "CWV Score", value: "98 / 100" },
      { label: "Attribution", value: "Full-funnel" },
      { label: "Iteration", value: "Data-led" },
    ],
    pipeline: [
      { step: "Design System", status: "Tokenized UI kits & interactive prototypes", state: "verified" },
      { step: "Technical SEO", status: "Semantic schema & sub-second loads", state: "verified" },
      { step: "Acquisition", status: "Paid campaigns & conversion loops", state: "active" },
    ],
    stack: ["Figma", "Technical SEO", "Analytics", "CRO"],
    href: "/digitalmarketing",
  },
];

export default function HeroWorkbench() {
  const [activeId, setActiveId] = useState("product");
  const prefersReducedMotion = useReducedMotion();
  const active = tracks.find((t) => t.id === activeId) || tracks[0];
  const ActiveIcon = active.icon;

  return (
    <SpotlightCard
      className="mx-auto mt-12 w-full max-w-5xl rounded-2xl text-left sm:mt-16"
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
            <span className="size-2.5 rounded-full opacity-75" style={{ background: "var(--field-dim)" }} />
            <span className="size-2.5 rounded-full opacity-75" style={{ background: "var(--field-mid)" }} />
            <span className="size-2.5 rounded-full opacity-75" style={{ background: "var(--primary)" }} />
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
            <Terminal className="size-3.5" style={{ color: "var(--primary)" }} aria-hidden="true" />
            studio.thetechresolver / capabilities
          </span>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 font-mono text-[0.7rem]" style={{ borderColor: "var(--border-strong)", color: "var(--muted-foreground)" }}>
          <span className="blink-soft size-1.5 rounded-full" style={{ background: "var(--primary)" }} aria-hidden="true" />
          Interactive blueprint
        </span>
      </div>

      {/* Capability selector tabs */}
      <div
        role="tablist"
        aria-label="Studio engineering capabilities"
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
              className="relative flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 font-sans text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm"
              style={{
                color: isSelected ? "var(--foreground)" : "var(--muted-foreground)",
                outlineColor: "var(--ring)",
              }}
            >
              {isSelected ? (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : "hero-workbench-tab"}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                  className="absolute inset-0 rounded-xl border"
                  style={{
                    borderColor: "color-mix(in oklab, var(--primary) 40%, var(--border-strong))",
                    background: "color-mix(in oklab, var(--primary) 10%, var(--muted))",
                  }}
                />
              ) : null}
              <Icon
                className="relative z-10 size-4"
                style={{ color: isSelected ? "var(--primary)" : "var(--muted-foreground)" }}
                aria-hidden="true"
              />
              <span className="relative z-10">{track.label}</span>
              <span
                className="relative z-10 hidden font-mono text-[0.65rem] opacity-70 sm:inline"
              >
                {track.code}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active capability panel */}
      <div
        role="tabpanel"
        className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.2fr_1fr] lg:gap-8"
      >
        <div className="flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs" style={{ color: "var(--primary)" }}>
              <ActiveIcon className="size-4" aria-hidden="true" />
              <span>Track {active.code}</span>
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
          </div>

          <div className="mt-6">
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

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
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
          className="flex flex-col justify-between rounded-xl border p-4 sm:p-5"
          style={{
            borderColor: "var(--border)",
            background: "color-mix(in oklab, var(--background) 78%, var(--muted))",
          }}
        >
          <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--border)" }}>
            <span className="label-mono">Delivery pipeline</span>
            <span className="inline-flex items-center gap-1 font-mono text-[0.68rem]" style={{ color: "var(--primary)" }}>
              <Sparkles className="size-3" aria-hidden="true" />
              Senior-led
            </span>
          </div>

          <div className="my-4 space-y-3">
            {active.pipeline.map((item, idx) => (
              <div
                key={item.step}
                className="flex items-start gap-3 rounded-xl border p-3.5"
                style={{
                  borderColor:
                    item.state === "active"
                      ? "color-mix(in oklab, var(--primary) 35%, var(--border))"
                      : "var(--border)",
                  background: "var(--card)",
                }}
              >
                <span
                  className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[0.65rem] font-medium"
                  style={{
                    background:
                      item.state === "active"
                        ? "color-mix(in oklab, var(--primary) 16%, transparent)"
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
                    <CheckCircle2
                      className="size-3.5 shrink-0"
                      style={{
                        color: item.state === "active" ? "var(--primary)" : "var(--muted-foreground)",
                      }}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-0.5 font-sans text-xs" style={{ color: "var(--muted-foreground)" }}>
                    {item.status}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="flex items-center justify-between border-t pt-3 font-mono text-[0.7rem]"
            style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}
          >
            <span>Direct access to founders</span>
            <span style={{ color: "var(--primary)" }}>Zero agency drag</span>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
