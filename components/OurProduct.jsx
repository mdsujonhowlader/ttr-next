"use client";

import { ArrowUpRight, BriefcaseBusiness, Layers, ShoppingBag, Users } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import SectionHeading from "@/components/site/SectionHeading";
import SpotlightCard from "@/components/site/SpotlightCard";
import ourProducts from "@/utils/ourproducts";

const categoryIcons = {
  operations: BriefcaseBusiness,
  commerce: ShoppingBag,
  workforce: Users,
};

export default function OurProduct({ products = null }) {
  const groups =
    Array.isArray(products) && products.length > 0 ? products : ourProducts;
  const [selectedId, setSelectedId] = useState(groups[0].id);
  const prefersReducedMotion = useReducedMotion();
  const activeGroup =
    groups.find((group) => group.id === selectedId) || groups[0];

  return (
    <section className="section-block cv-auto-section">
      <div className="site-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="03 / Product showcase"
            title="Platforms built for everyday reliability."
            description="A curated look at the operational software, commerce engines, and custom platforms we design and engineer for real businesses."
          />

          <Link href="/projects" className="btn-ghost w-fit shrink-0">
            Explore case studies
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Category pill switcher */}
        <div
          role="tablist"
          aria-label="Product solution categories"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {groups.map((group, index) => {
            const Icon = categoryIcons[group.id] || BriefcaseBusiness;
            const isSelected = group.id === activeGroup.id;

            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(group.id)}
                className="relative inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2.5 font-sans text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  borderColor: isSelected
                    ? "color-mix(in oklab, var(--primary) 45%, var(--border-strong))"
                    : "var(--border-strong)",
                  color: isSelected ? "var(--foreground)" : "var(--muted-foreground)",
                  outlineColor: "var(--ring)",
                }}
              >
                {isSelected ? (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "products-tab-pill"}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "color-mix(in oklab, var(--primary) 13%, var(--muted))",
                    }}
                  />
                ) : null}
                <span
                  className="relative z-10 font-mono text-[0.7rem]"
                  style={{ color: "var(--primary)" }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Icon className="relative z-10 size-4" aria-hidden="true" />
                <span className="relative z-10">{group.name}</span>
              </button>
            );
          })}
        </div>

        <p
          className="mt-4 font-sans text-sm"
          style={{ color: "var(--muted-foreground)" }}
        >
          {activeGroup.tagline}
        </p>

        {/* Product cards grid — Framed App-Window Project Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroup.id}
            role="tabpanel"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 grid gap-6 md:grid-cols-2"
          >
            {activeGroup.contents.map((item, idx) => (
              <div key={item.id} className="studio-card-container h-full">
                <SpotlightCard
                  as="article"
                  tilt
                  className="group flex h-full flex-col justify-between"
                >
                  {/* Framed App-Window Media Stage */}
                  <div
                    className="relative overflow-hidden border-b px-4 pt-4"
                    style={{
                      borderColor: "var(--border)",
                      background:
                        "radial-gradient(90% 70% at 50% 0%, color-mix(in oklab, var(--primary) 13%, transparent), transparent 75%), color-mix(in oklab, var(--muted) 70%, var(--card))",
                    }}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2 px-1">
                      <div className="flex min-w-0 items-center gap-2">
                        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                          <span
                            className="size-2 rounded-full opacity-75"
                            style={{ background: "var(--field-dim)" }}
                          />
                          <span
                            className="size-2 rounded-full opacity-75"
                            style={{ background: "var(--field-mid)" }}
                          />
                          <span
                            className="size-2 rounded-full opacity-75"
                            style={{ background: "var(--primary)" }}
                          />
                        </div>
                        <span
                          className="truncate rounded-md border px-2 py-0.5 font-mono text-[0.65rem]"
                          style={{
                            borderColor: "var(--border)",
                            background: "color-mix(in oklab, var(--card) 80%, transparent)",
                            color: "var(--muted-foreground)",
                          }}
                        >
                          platform.thetechresolver / {activeGroup.id}
                        </span>
                      </div>
                      <span
                        className="shrink-0 font-mono text-[0.68rem] font-medium tabular-nums"
                        style={{ color: "var(--primary)" }}
                      >
                        /0{idx + 1}
                      </span>
                    </div>

                    <div
                      className="relative aspect-[16/10] overflow-hidden rounded-t-xl border border-b-0 transition-transform duration-500 ease-out group-hover:translate-y-0.5"
                      style={{
                        borderColor: "var(--border-strong)",
                        background: "var(--card)",
                        boxShadow: "0 -8px 28px -12px oklch(0 0 0 / 0.55)",
                      }}
                    >
                      <Image
                        src={item.src}
                        alt={item.contentName}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>

                  {/* Content Region */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.66rem] uppercase tracking-wider"
                        style={{
                          borderColor:
                            "color-mix(in oklab, var(--primary) 35%, var(--border-strong))",
                          background:
                            "color-mix(in oklab, var(--primary) 10%, var(--muted))",
                          color: "var(--primary)",
                        }}
                      >
                        <Layers className="size-3" aria-hidden="true" />
                        {activeGroup.name}
                      </span>

                      <span
                        aria-hidden="true"
                        className="flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-[var(--primary-foreground)]"
                        style={{
                          borderColor: "var(--border-strong)",
                          color: "var(--muted-foreground)",
                        }}
                      >
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <h3
                      className="mt-4 font-sans text-xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-[var(--primary)]"
                      style={{ color: "var(--foreground)" }}
                    >
                      <Link href="/projects" className="card-link">
                        {item.contentName}
                      </Link>
                    </h3>

                    <p
                      className="mt-2.5 flex-1 font-sans text-sm leading-relaxed text-pretty"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {item.description}
                    </p>

                    <footer
                      className="mt-6 flex items-center justify-between gap-3 border-t pt-4"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border px-2 py-0.5 font-mono text-[0.66rem]"
                            style={{
                              borderColor: "var(--border)",
                              background: "var(--muted)",
                              color: "var(--muted-foreground)",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href="/contacts"
                        className="font-mono text-xs font-medium transition-colors hover:text-[var(--primary)]"
                        style={{ color: "var(--foreground)" }}
                      >
                        Request demo &rarr;
                      </Link>
                    </footer>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
