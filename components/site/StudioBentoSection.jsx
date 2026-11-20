"use client";

import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import SpotlightCard from "@/components/site/SpotlightCard";
import {
  Activity,
  Bot,
  CheckCircle2,
  Cpu,
  Gauge,
  Palette,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useState } from "react";

const agentNodes = [
  {
    id: "intent",
    title: "01 · Intent Parser",
    detail: "Structured Zod schema extraction with 18ms p95 latency.",
    metric: "18ms",
  },
  {
    id: "router",
    title: "02 · Context & Vector Mesh",
    detail: "Hybrid semantic retrieval + role-scoped permission guardrails.",
    metric: "99.4% recall",
  },
  {
    id: "tools",
    title: "03 · Autonomous Tool Runner",
    detail: "Sandboxed execution with deterministic fallback & human approval hooks.",
    metric: "0 hallucinations",
  },
];

const deploySteps = [
  { label: "git push origin main", status: "commit 9f4c2a1 verified", time: "120ms" },
  { label: "turbopack build & typecheck", status: "21/21 routes · 0 errors", time: "310ms" },
  { label: "playwright visual & a11y audit", status: "CWV 99 · WCAG AA+ pass", time: "240ms" },
  { label: "global edge promotion (iad1, sin1, fra1)", status: "Live with zero downtime", time: "38ms" },
];

const themePresets = [
  {
    name: "Emerald Core",
    accent: "#34d399",
    secondary: "#38bdf8",
    badge: "Enterprise flagship",
  },
  {
    name: "Electric Cyan",
    accent: "#38bdf8",
    secondary: "#818cf8",
    badge: "Cloud & DevTools",
  },
  {
    name: "Indigo Labs",
    accent: "#818cf8",
    secondary: "#f472b6",
    badge: "AI & Automation",
  },
];

export default function StudioBentoSection() {
  const [selectedNode, setSelectedNode] = useState(agentNodes[1]);
  const [deploying, setDeploying] = useState(false);
  const [deployStepIdx, setDeployStepIdx] = useState(deploySteps.length);
  const [activePreset, setActivePreset] = useState(themePresets[0]);

  function runDeploySimulation() {
    if (deploying) return;
    setDeploying(true);
    setDeployStepIdx(1);

    [2, 3, 4].forEach((step, idx) => {
      setTimeout(() => {
        setDeployStepIdx(step);
        if (step === 4) setDeploying(false);
      }, (idx + 1) * 420);
    });
  }

  return (
    <section className="section-block cv-auto-section">
      <div className="site-container">
        <SectionHeading
          eyebrow="02 / Architecture & craft"
          title="Engineered like the world's best product companies."
          description="We don't ship brochure ware. Every product we build combines autonomous AI workflows, sub-second edge performance, and tokenized design systems."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-12 sm:mt-12">
          {/* Card 1: 7 cols — Autonomous Agent & AI Orchestration Mesh */}
          <Reveal className="min-w-0 md:col-span-7" delay={0}>
            <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-7 lg:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs" style={{ color: "var(--primary)" }}>
                    <Bot className="size-4" aria-hidden="true" />
                    AI-Native Architecture
                  </span>
                  <span className="rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem]" style={{ borderColor: "var(--border-strong)", color: "var(--muted-foreground)" }}>
                    Click nodes to inspect
                  </span>
                </div>

                <h3 className="mt-3 font-sans text-xl font-semibold tracking-tight sm:text-2xl" style={{ color: "var(--foreground)" }}>
                  Multi-step AI agents with deterministic guardrails.
                </h3>
                <p className="mt-2 max-w-[54ch] font-sans text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                  We architect tool-using LLM pipelines with streaming UI, strict schema validation, and automated evaluation suites.
                </p>

                {/* Animated SVG Data Packet Flow Diagram */}
                <div
                  className="mt-6 overflow-hidden rounded-xl border p-4 sm:p-5"
                  style={{
                    borderColor: "var(--border)",
                    background: "color-mix(in oklab, var(--background) 80%, var(--muted))",
                  }}
                >
                  <svg
                    viewBox="0 0 540 76"
                    className="mb-4 h-16 w-full"
                    fill="none"
                    aria-hidden="true"
                  >
                    {/* Base lines */}
                    <path
                      d="M70 38 H260 M280 38 H470"
                      stroke="var(--border-strong)"
                      strokeWidth="2"
                    />
                    {/* Animated flowing packet stream */}
                    <path
                      d="M70 38 H470"
                      stroke="var(--primary)"
                      strokeWidth="2.5"
                      className="animate-dash-flow"
                    />
                    <circle cx="70" cy="38" r="14" fill="var(--card)" stroke="var(--primary)" strokeWidth="2" />
                    <circle cx="70" cy="38" r="4" fill="var(--primary)" />

                    <circle cx="270" cy="38" r="16" fill="var(--card)" stroke="var(--field-crest)" strokeWidth="2" />
                    <circle cx="270" cy="38" r="5" fill="var(--field-crest)" />

                    <circle cx="470" cy="38" r="14" fill="var(--card)" stroke="var(--primary)" strokeWidth="2" />
                    <circle cx="470" cy="38" r="4" fill="var(--primary)" />
                  </svg>

                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {agentNodes.map((node) => {
                      const active = selectedNode.id === node.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedNode(node)}
                          className="cursor-pointer rounded-xl border p-3 text-left transition-all"
                          style={{
                            borderColor: active
                              ? "color-mix(in oklab, var(--primary) 50%, var(--border-strong))"
                              : "var(--border)",
                            background: active
                              ? "color-mix(in oklab, var(--primary) 12%, var(--card))"
                              : "var(--card)",
                          }}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-mono text-[0.68rem] font-semibold" style={{ color: active ? "var(--primary)" : "var(--foreground)" }}>
                              {node.title}
                            </span>
                          </div>
                          <p className="mt-1 font-mono text-[0.65rem]" style={{ color: "var(--muted-foreground)" }}>
                            {node.metric}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div
                    className="mt-3 flex items-center justify-between rounded-lg border px-3.5 py-2.5 font-sans text-xs"
                    style={{
                      borderColor: "var(--border)",
                      background: "var(--card)",
                      color: "var(--foreground)",
                    }}
                  >
                    <span>{selectedNode.detail}</span>
                    <span className="ml-3 shrink-0 font-mono text-[0.68rem]" style={{ color: "var(--primary)" }}>
                      {selectedNode.metric}
                    </span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 2: 5 cols — Sub-second Core Web Vitals & Speed */}
          <Reveal className="min-w-0 md:col-span-5" delay={0.08}>
            <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-7 lg:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs" style={{ color: "var(--field-crest)" }}>
                    <Gauge className="size-4" aria-hidden="true" />
                    Performance First
                  </span>
                  <span className="font-mono text-xs font-semibold" style={{ color: "var(--primary)" }}>
                    ● 99 / 100 CWV
                  </span>
                </div>

                <h3 className="mt-3 font-sans text-xl font-semibold tracking-tight sm:text-2xl" style={{ color: "var(--foreground)" }}>
                  Sub-second loads that compound conversion.
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                  Every millisecond counts. We optimize React Server Components, edge caching, and compositor-thread motion from day one.
                </p>

                {/* Score gauges */}
                <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    { label: "Performance", score: "99" },
                    { label: "Accessibility", score: "100" },
                    { label: "Technical SEO", score: "100" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex min-w-0 flex-col items-center rounded-xl border p-2.5 text-center sm:p-3.5"
                      style={{
                        borderColor: "var(--border)",
                        background: "color-mix(in oklab, var(--muted) 55%, transparent)",
                      }}
                    >
                      <span
                        className="flex size-10 items-center justify-center rounded-full border-2 font-mono text-sm font-bold tabular-nums sm:size-12 sm:text-base"
                        style={{
                          borderColor: "var(--primary)",
                          color: "var(--foreground)",
                          boxShadow: "0 0 20px -4px color-mix(in oklab, var(--primary) 45%, transparent)",
                        }}
                      >
                        {item.score}
                      </span>
                      <span className="mt-2 truncate w-full font-mono text-[0.58rem] uppercase tracking-wider sm:text-[0.65rem]" style={{ color: "var(--muted-foreground)" }}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Latency comparison bars */}
              <div
                className="mt-5 space-y-2.5 rounded-xl border p-4 font-mono text-xs"
                style={{
                  borderColor: "var(--border)",
                  background: "color-mix(in oklab, var(--background) 78%, var(--muted))",
                }}
              >
                <div>
                  <div className="flex justify-between text-[0.7rem]">
                    <span style={{ color: "var(--foreground)" }}>The Tech Resolver Edge</span>
                    <span style={{ color: "var(--primary)" }}>0.58s LCP</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full" style={{ background: "var(--muted)" }}>
                    <div className="h-full w-[22%] rounded-full" style={{ background: "var(--primary)" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[0.7rem]" style={{ color: "var(--muted-foreground)" }}>
                    <span>Typical Agency Build</span>
                    <span>3.40s LCP</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full" style={{ background: "var(--muted)" }}>
                    <div className="h-full w-[88%] rounded-full opacity-40" style={{ background: "var(--muted-foreground)" }} />
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 3: 5 cols — Interactive CI/CD Deployment Simulator */}
          <Reveal className="min-w-0 md:col-span-5" delay={0.12}>
            <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-7 lg:p-8">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs" style={{ color: "var(--primary)" }}>
                    <Terminal className="size-4" aria-hidden="true" />
                    Zero-Downtime CI/CD
                  </span>
                  <button
                    type="button"
                    onClick={runDeploySimulation}
                    disabled={deploying}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.68rem] transition-colors hover:border-[var(--primary)] hover:text-[var(--foreground)] disabled:opacity-60"
                    style={{
                      borderColor: "var(--border-strong)",
                      background: "var(--muted)",
                      color: "var(--primary)",
                    }}
                  >
                    {deploying ? (
                      <>
                        <RefreshCw className="size-3 animate-spin" aria-hidden="true" />
                        Deploying...
                      </>
                    ) : (
                      <>
                        <Play className="size-3" aria-hidden="true" />
                        Simulate deploy
                      </>
                    )}
                  </button>
                </div>

                <h3 className="mt-3 font-sans text-xl font-semibold tracking-tight sm:text-2xl" style={{ color: "var(--foreground)" }}>
                  Weekly production releases without drama.
                </h3>

                <div
                  className="mt-5 space-y-2.5 rounded-xl border p-4 font-mono text-xs"
                  style={{
                    borderColor: "var(--border)",
                    background: "color-mix(in oklab, var(--background) 82%, var(--muted))",
                  }}
                >
                  {deploySteps.map((step, i) => {
                    const done = i < deployStepIdx;
                    return (
                      <div
                        key={step.label}
                        className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2 transition-opacity duration-200"
                        style={{
                          borderColor: done ? "var(--border-strong)" : "var(--border)",
                          background: "var(--card)",
                          opacity: done ? 1 : 0.35,
                        }}
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium" style={{ color: "var(--foreground)" }}>
                            $ {step.label}
                          </p>
                          <p className="truncate text-[0.65rem]" style={{ color: "var(--muted-foreground)" }}>
                            {step.status}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <span className="text-[0.65rem] tabular-nums" style={{ color: "var(--primary)" }}>
                            {step.time}
                          </span>
                          <CheckCircle2 className="size-3.5" style={{ color: "var(--primary)" }} aria-hidden="true" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 4: 7 cols — Interactive Tokenized Design Systems */}
          <Reveal className="min-w-0 md:col-span-7" delay={0.16}>
            <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-7 lg:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs" style={{ color: "var(--field-hover)" }}>
                    <Palette className="size-4" aria-hidden="true" />
                    Tokenized Design Systems
                  </span>

                  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Preview design token theme">
                    {themePresets.map((preset) => {
                      const active = activePreset.name === preset.name;
                      return (
                        <button
                          key={preset.name}
                          type="button"
                          onClick={() => setActivePreset(preset)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.68rem] transition-colors"
                          style={{
                            borderColor: active ? preset.accent : "var(--border-strong)",
                            background: active ? "var(--muted)" : "transparent",
                            color: active ? "var(--foreground)" : "var(--muted-foreground)",
                          }}
                        >
                          <span
                            className="size-2 rounded-full"
                            style={{ background: preset.accent }}
                            aria-hidden="true"
                          />
                          {preset.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <h3 className="mt-3 font-sans text-xl font-semibold tracking-tight sm:text-2xl" style={{ color: "var(--foreground)" }}>
                  Bespoke UI systems engineered for scale and accessibility.
                </h3>
                <p className="mt-2 max-w-[54ch] font-sans text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                  We craft multi-brand design tokens, accessible keyboard primitives, and tactile micro-interactions that stay consistent across every screen.
                </p>

                {/* Live reactive token preview surface */}
                <div
                  className="mt-6 grid gap-4 rounded-xl border p-4 sm:grid-cols-[1.15fr_0.85fr] sm:p-5"
                  style={{
                    borderColor: "var(--border)",
                    background: "color-mix(in oklab, var(--background) 80%, var(--muted))",
                  }}
                >
                  <div
                    className="flex flex-col justify-between rounded-xl border p-4 transition-colors duration-300"
                    style={{
                      borderColor: activePreset.accent,
                      background: "var(--card)",
                      boxShadow: `0 12px 32px -16px ${activePreset.accent}40`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[0.65rem] font-medium"
                        style={{
                          background: `${activePreset.accent}22`,
                          color: activePreset.accent,
                        }}
                      >
                        <Sparkles className="size-3" aria-hidden="true" />
                        {activePreset.badge}
                      </span>
                      <span className="font-mono text-[0.65rem]" style={{ color: "var(--muted-foreground)" }}>
                        AA+ contrast
                      </span>
                    </div>

                    <div className="my-4">
                      <p className="font-sans text-base font-semibold" style={{ color: "var(--foreground)" }}>
                        Reactive Token Preview
                      </p>
                      <p className="mt-1 font-sans text-xs" style={{ color: "var(--muted-foreground)" }}>
                        Switch presets above to inspect live token propagation.
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-sans text-xs font-semibold"
                        style={{
                          background: activePreset.accent,
                          color: "#04130e",
                        }}
                      >
                        Primary Action
                      </span>
                      <span
                        className="rounded-lg border px-3 py-1.5 font-mono text-[0.68rem]"
                        style={{
                          borderColor: "var(--border-strong)",
                          color: "var(--foreground)",
                        }}
                      >
                        {activePreset.accent}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between space-y-2 font-mono text-xs">
                    {[
                      { icon: ShieldCheck, label: "Keyboard & screen-reader tested" },
                      { icon: Activity, label: "Physics spring curves (60fps)" },
                      { icon: Cpu, label: "Zero-runtime CSS token cascade" },
                    ].map(({ icon: Icon, label }) => (
                      <div
                        key={label}
                        className="flex items-center gap-2.5 rounded-xl border p-3"
                        style={{
                          borderColor: "var(--border)",
                          background: "var(--card)",
                          color: "var(--foreground)",
                        }}
                      >
                        <Icon className="size-4 shrink-0" style={{ color: activePreset.accent }} aria-hidden="true" />
                        <span className="font-sans text-xs">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
