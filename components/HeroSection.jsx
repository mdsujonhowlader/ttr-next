import HeroTechBar from "@/components/site/HeroTechBar";
import HeroWorkbench from "@/components/site/HeroWorkbench";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const guarantees = [
  "Direct senior engineers",
  "Weekly production drops",
  "24h response SLA",
];

export default function HeroSection() {
  return (
    <section
      className="relative isolate flex flex-col overflow-hidden border-b"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none absolute inset-0 opacity-80"
      />

      {/* Ambient perceptual oklab aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 48% at 50% -4%, color-mix(in oklab, var(--primary) 18%, transparent), transparent 70%), radial-gradient(45% 40% at 82% 16%, color-mix(in oklab, var(--field-crest) 11%, transparent), transparent 65%), radial-gradient(40% 35% at 18% 20%, color-mix(in oklab, var(--field-hover) 9%, transparent), transparent 65%)",
        }}
      />

      <div className="site-container relative flex flex-1 flex-col items-center pt-12 pb-14 text-center sm:pt-16 sm:pb-20">
        <Link
          href="/contacts"
          className="group inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs transition-colors duration-200 hover:border-[var(--primary)]"
          style={{
            borderColor: "color-mix(in oklab, var(--primary) 35%, var(--border-strong))",
            background: "color-mix(in oklab, var(--card) 82%, transparent)",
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

        <h1 className="mt-7 max-w-4xl font-sans text-[clamp(2.5rem,1.45rem+4.2vw,4.85rem)] leading-[1.03] font-semibold tracking-[-0.045em] text-balance">
          <span className="text-gradient-hero">We engineer digital products</span>{" "}
          <span className="banded-text">that define categories.</span>
        </h1>

        <p
          className="mt-6 max-w-[58ch] font-sans text-base leading-relaxed text-pretty sm:text-lg sm:leading-relaxed"
          style={{ color: "var(--muted-foreground)" }}
        >
          The Tech Resolver is a senior product studio crafting{" "}
          <span style={{ color: "var(--foreground)" }} className="font-medium">
            AI-native software, high-velocity web platforms, and scalable growth systems
          </span>{" "}
          for ambitious founders and product teams.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/contacts" className="btn-brand px-6 py-3 text-[0.95rem]">
            Start a project
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/projects" className="btn-ghost px-6 py-3 text-[0.95rem]">
            Explore our work
          </Link>
        </div>

        <ul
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
        </ul>

        <HeroWorkbench />
      </div>

      <HeroTechBar />
    </section>
  );
}
