"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

const fade = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: "easeOut" },
};

const lines = [
  "$ whoami",
  "the tech resolver — digital product studio",
  "$ status",
  "design, engineering, growth systems",
  "$ uptime",
  "always on. always shipping.",
];

export default function HeroSection() {
  return (
    <section
      className="relative -mt-px overflow-hidden border-b"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="pixel-field hero-pixels pointer-events-none absolute inset-0" />

      <div className="site-container relative py-14 sm:py-20">
        <motion.div className="text-center" {...fade}>
          <div className="mb-5 flex items-center justify-center gap-2">
            <span className="size-1.5" style={{ background: "var(--primary)" }} />
            <span className="label-mono">The digital product studio</span>
          </div>

          <h1
            className="banded-text font-sans text-[clamp(2.8rem,11vw,7.5rem)] leading-[0.86] font-black tracking-[-0.06em] uppercase"
          >
            tech
            <br />
            resolver
          </h1>

          <p
            className="mx-auto mt-6 max-w-xl font-mono text-sm leading-6"
            style={{ color: "var(--muted-foreground)" }}
          >
            Beautiful software, considered design, and systems that scale.
            Built for businesses who refuse to blend in.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-20">
          <motion.div {...fade} transition={{ duration: 0.5, delay: 0.1 }}>
            <span
              className="block font-sans text-6xl leading-none font-bold"
              style={{ color: "var(--primary)" }}
              aria-hidden="true"
            >
              “
            </span>
            <h2 className="section-title mt-2 text-balance">
              We can design it. We can build it. We can scale it.
            </h2>
            <p
              className="mt-5 max-w-xl font-mono text-sm leading-7"
              style={{ color: "var(--muted-foreground)" }}
            >
              From the first sketch to production and beyond — one senior team,
              one clear process, no handoffs. Strategy, design and engineering
              in the same room.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contacts" className="btn-brand">
                Start a project
                <ArrowUpRight className="size-3.5" />
              </Link>
              <Link href="/projects" className="btn-ghost">
                See our work
              </Link>
            </div>

            <div
              className="mt-10 grid grid-cols-3 border-t pt-5"
              style={{ borderColor: "var(--border)" }}
            >
              {[
                { value: "50+", label: "Products shipped" },
                { value: "8 yrs", label: "Building" },
                { value: "24/7", label: "Support" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-sans text-xl font-semibold" style={{ color: "var(--foreground)" }}>
                    {stat.value}
                  </p>
                  <p className="label-mono mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...fade}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="panel font-mono text-xs leading-7"
            style={{ color: "var(--muted-foreground)" }}
          >
            <div
              className="mb-4 flex items-center gap-2 border-b pb-3"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="size-2" style={{ background: "var(--field-dim)" }} />
              <span className="size-2" style={{ background: "var(--field-mid)" }} />
              <span className="size-2" style={{ background: "var(--primary)" }} />
              <span className="ml-2 label-mono">~/studio</span>
            </div>
            {lines.map((line, i) => (
              <p key={line} className="flex gap-2">
                <span style={{ color: i % 2 === 0 ? "var(--primary)" : "var(--field-crest)" }}>
                  {i % 2 === 0 ? "›" : " "}
                </span>
                <span>{line}</span>
              </p>
            ))}
            <div className="mt-5 space-y-2">
              {["Design systems", "Web applications", "Growth platforms"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check className="size-3.5" style={{ color: "var(--primary)" }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
