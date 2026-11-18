"use client";

import { motion } from "motion/react";

export default function ProjectHero({ totalProjects, totalCategories }) {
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
            <span className="label-mono">02 / Selected work</span>
          </div>

          <h1
            className="font-sans text-[clamp(2.5rem,8vw,4.75rem)] leading-[0.96] font-semibold tracking-[-0.05em] text-balance"
            style={{ color: "var(--foreground)" }}
          >
            Products built
            <br />
            <span style={{ color: "var(--primary)" }}>to be used.</span>
          </h1>

          <p className="section-subtitle max-w-2xl text-pretty">
            A curated collection of work across digital products, web
            applications, and brand experiences.
          </p>

          <div className="mt-10 grid max-w-lg grid-cols-2 border-t" style={{ borderColor: "var(--border)" }}>
            <div className="border-b border-r py-5" style={{ borderColor: "var(--border)" }}>
              <p className="font-sans text-2xl font-semibold" style={{ color: "var(--foreground)" }}>
                {String(totalProjects).padStart(2, "0")}
              </p>
              <p className="label-mono mt-1">Total projects</p>
            </div>
            <div className="border-b py-5" style={{ borderColor: "var(--border)" }}>
              <p className="font-sans text-2xl font-semibold" style={{ color: "var(--primary)" }}>
                {String(totalCategories).padStart(2, "0")}
              </p>
              <p className="label-mono mt-1">Categories</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
