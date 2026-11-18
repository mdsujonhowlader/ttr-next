"use client";

import { motion } from "motion/react";

export default function BlogHeroSection() {
  return (
    <section className="relative overflow-hidden border-b" style={{ borderColor: "var(--border)" }}>
      <div className="pixel-field hero-pixels pointer-events-none absolute inset-0 opacity-70" />

      <div className="site-container relative py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="mb-5 flex items-center gap-2">
            <span className="size-1.5" style={{ background: "var(--primary)" }} />
            <span className="label-mono">03 / Field notes</span>
          </div>

          <h1
            className="font-sans text-[clamp(2.5rem,8vw,4.75rem)] leading-[0.96] font-semibold tracking-[-0.05em] text-balance"
            style={{ color: "var(--foreground)" }}
          >
            Notes from
            <br />
            <span className="banded-text">the workshop.</span>
          </h1>

          <p className="section-subtitle max-w-2xl text-pretty">
            Insights, tutorials and latest tech trends from the team at The Tech
            Resolver. Written while we build.
          </p>

          <div
            className="mt-10 inline-flex items-center gap-3 border px-4 py-3 font-mono text-xs"
            style={{ borderColor: "var(--border)" }}
          >
            <span className="blink-soft size-1.5" style={{ background: "var(--primary)" }} />
            <span style={{ color: "var(--muted-foreground)" }}>$ feed --latest</span>
            <span style={{ color: "var(--foreground)" }}>publishing weekly</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
