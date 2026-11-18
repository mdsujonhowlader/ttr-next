import HeroOrbit from "@/components/site/HeroOrbit";
import HeroTechBar from "@/components/site/HeroTechBar";
import PixelWordmark from "@/components/site/PixelWordmark";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      className="relative isolate flex min-h-[calc(100svh-90px)] flex-col overflow-hidden border-b"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="pixel-field hero-pixels pointer-events-none absolute inset-0 opacity-60" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 34%, color-mix(in srgb, var(--field-lit) 16%, transparent), transparent 42%), radial-gradient(circle at 50% 22%, color-mix(in srgb, var(--field-crest) 10%, transparent), transparent 34%), linear-gradient(to bottom, transparent 55%, var(--background) 100%)",
        }}
      />

      <HeroOrbit />

      <div className="site-container relative flex flex-1 flex-col items-center justify-center py-4 text-center sm:py-6">
        <Link
          href="/contacts"
          className="group inline-flex max-w-full items-center gap-2 border px-3.5 py-1.5 text-left font-mono text-[12px] leading-snug transition-colors duration-150 hover:border-[var(--primary)] sm:text-[13px]"
          style={{
            borderColor: "color-mix(in srgb, var(--primary) 35%, var(--border))",
            background: "color-mix(in srgb, var(--background) 60%, transparent)",
            color: "var(--muted-foreground)",
          }}
        >
          <span
            className="blink-soft size-1.5 shrink-0"
            style={{ background: "var(--primary)" }}
          />
          <span>Available for new projects</span>
          <span className="hidden opacity-50 sm:inline">·</span>
          <span className="hidden sm:inline">Booking Q1 2027</span>
          <ArrowUpRight
            className="size-3 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            style={{ color: "var(--primary)" }}
          />
        </Link>

        <h1 className="sr-only">The Tech Resolver — digital product studio</h1>

        <PixelWordmark className="mt-6 w-[92%] max-w-[880px] sm:mt-7" />

        <p
          className="mt-4 max-w-2xl font-mono text-base leading-7 text-balance sm:mt-5 sm:text-lg sm:leading-8"
          style={{ color: "var(--muted-foreground)" }}
        >
          The digital product studio{" "}
          <span style={{ color: "var(--foreground)" }}>
            for the age of agents.
          </span>
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6">
          <Link href="/contacts" className="btn-brand px-5 py-2.5 text-[15px]">
            Start a project
            <ArrowUpRight className="size-3.5" />
          </Link>
          <Link href="/projects" className="btn-ghost px-5 py-2.5 text-[15px]">
            See our work
          </Link>
        </div>
      </div>

      <HeroTechBar />
    </section>
  );
}
