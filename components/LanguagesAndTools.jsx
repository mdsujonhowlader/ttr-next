"use client";

import Image from "next/image";
import { useState } from "react";

import SectionHeading from "@/components/site/SectionHeading";
import SpotlightCard from "@/components/site/SpotlightCard";
import languagesAndTools from "@/utils/languageandtools";

const categories = ["All", "Frontend", "Backend", "Data & Cloud"];

export default function LanguagesAndTools({ tools = null }) {
  const allTools =
    Array.isArray(tools) && tools.length > 0 ? tools : languagesAndTools;
  const [selected, setSelected] = useState("All");

  const visibleTools =
    selected === "All"
      ? allTools
      : allTools.filter((tool) => tool.category === selected);

  return (
    <section className="section-block cv-auto-section">
      <div className="site-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="06 / Technology stack"
            title="Modern tools chosen for longevity."
            description="A pragmatic, battle-tested toolkit engineered for fast iteration, strong type safety, and effortless scale."
          />

          <div
            role="tablist"
            aria-label="Filter technologies by layer"
            className="flex flex-wrap gap-1.5"
          >
            {categories.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(cat)}
                  className="cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    borderColor: active
                      ? "color-mix(in oklab, var(--primary) 50%, var(--border-strong))"
                      : "var(--border-strong)",
                    background: active
                      ? "color-mix(in oklab, var(--primary) 13%, var(--muted))"
                      : "var(--card)",
                    color: active ? "var(--foreground)" : "var(--muted-foreground)",
                    outlineColor: "var(--ring)",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
          {visibleTools.map((tool, index) => (
            <SpotlightCard
              key={tool.id}
              className="group flex items-center gap-3.5 rounded-xl p-4"
            >
              <span
                className="relative flex size-10 shrink-0 items-center justify-center rounded-lg border p-2 transition-colors group-hover:border-[var(--primary)]"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--muted)",
                }}
              >
                <Image
                  src={tool.imageSrc?.light || "/file.svg"}
                  alt=""
                  width={24}
                  height={24}
                  className="size-5 object-contain dark:hidden"
                />
                <Image
                  src={tool.imageSrc?.dark || "/file.svg"}
                  alt=""
                  width={24}
                  height={24}
                  className={`hidden size-5 object-contain dark:block ${
                    tool.invertDark ? "dark:invert" : ""
                  }`}
                />
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className="truncate font-sans text-sm font-medium"
                  style={{ color: "var(--foreground)" }}
                >
                  {tool.name}
                </p>
                <p className="font-mono text-[0.65rem]" style={{ color: "var(--muted-foreground)" }}>
                  {tool.category}
                </p>
              </div>
              <span
                className="hidden font-mono text-[0.65rem] tabular-nums sm:inline"
                style={{ color: "var(--primary)" }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
