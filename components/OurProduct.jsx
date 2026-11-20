"use client";

import { ArrowUpRight, BriefcaseBusiness, ShoppingBag, Users } from "lucide-react";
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

export default function OurProduct() {
  const [selectedId, setSelectedId] = useState(ourProducts[0].id);
  const prefersReducedMotion = useReducedMotion();
  const activeGroup =
    ourProducts.find((group) => group.id === selectedId) || ourProducts[0];

  return (
    <section className="section-block">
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
          {ourProducts.map((group, index) => {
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

        {/* Product cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroup.id}
            role="tabpanel"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 grid gap-5 md:grid-cols-2"
          >
            {activeGroup.contents.map((item) => (
              <SpotlightCard
                key={item.id}
                as="article"
                tilt
                className="group flex flex-col"
              >
              <div
                className="relative aspect-[16/10] overflow-hidden border-b"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--muted)",
                }}
              >
                <Image
                  src={item.src}
                  alt={item.contentName}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, color-mix(in oklab, var(--card) 55%, transparent), transparent 45%)",
                  }}
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border px-2 py-0.5 font-mono text-[0.68rem]"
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

                <h3
                  className="mt-4 font-sans text-xl font-semibold tracking-tight"
                  style={{ color: "var(--foreground)" }}
                >
                  {item.contentName}
                </h3>

                <p
                  className="mt-2.5 flex-1 font-sans text-sm leading-relaxed text-pretty"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {item.description}
                </p>

                <div
                  className="mt-6 flex items-center justify-between border-t pt-4"
                  style={{ borderColor: "var(--border)" }}
                >
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 font-sans text-sm font-medium transition-colors hover:underline"
                    style={{ color: "var(--primary)" }}
                  >
                    View case studies
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contacts"
                    className="font-mono text-xs transition-colors hover:text-[var(--foreground)]"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Request demo
                  </Link>
                </div>
              </div>
              </SpotlightCard>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
