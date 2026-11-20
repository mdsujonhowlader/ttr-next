"use client";

import { ArrowUpRight, Code2, Layers } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import SpotlightCard from "@/components/site/SpotlightCard";

function ProjectBlueprintFallback({ category, name }) {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center"
      style={{
        background:
          "radial-gradient(80% 80% at 50% 20%, color-mix(in oklab, var(--primary) 18%, transparent), transparent 70%), var(--muted)",
      }}
    >
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none absolute inset-0 opacity-70"
      />
      <span
        className="relative flex size-12 items-center justify-center rounded-2xl border"
        style={{
          borderColor: "var(--border-strong)",
          background: "var(--card)",
          color: "var(--primary)",
          boxShadow: "var(--shadow-card)",
        }}
      >
        <Code2 className="size-5" aria-hidden="true" />
      </span>
      <p
        className="relative mt-3 max-w-[22ch] truncate font-mono text-xs font-medium"
        style={{ color: "var(--foreground)" }}
      >
        {name}
      </p>
      <p className="label-mono relative mt-1">{category || "Enterprise System"}</p>
    </div>
  );
}

export default function ProjectCard({ project, index = 1 }) {
  const [imgFailed, setImgFailed] = useState(false);
  const number = String(index).padStart(2, "0");
  const hasImage = Boolean(project.projectImage && !imgFailed);

  return (
    <div className="studio-card-container h-full">
      <SpotlightCard
        as="article"
        tilt
        className="group flex h-full flex-col justify-between"
      >
        {/* Framed App-Window Media Stage */}
        <div
          className="relative overflow-hidden border-b px-3.5 pt-3.5"
          style={{
            borderColor: "var(--border)",
            background:
              "radial-gradient(90% 70% at 50% 0%, color-mix(in oklab, var(--primary) 13%, transparent), transparent 75%), color-mix(in oklab, var(--muted) 70%, var(--card))",
          }}
        >
          {/* Mini browser chrome header */}
          <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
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
                app://{project.slug || "case-study"}
              </span>
            </div>

            <span
              className="shrink-0 font-mono text-[0.68rem] font-medium tabular-nums"
              style={{ color: "var(--primary)" }}
            >
              /{number}
            </span>
          </div>

          {/* Inset viewport preview */}
          <div
            className="relative aspect-[16/10] overflow-hidden rounded-t-xl border border-b-0 transition-transform duration-500 ease-out group-hover:translate-y-0.5"
            style={{
              borderColor: "var(--border-strong)",
              background: "var(--card)",
              boxShadow: "0 -8px 28px -12px oklch(0 0 0 / 0.55)",
            }}
          >
            {hasImage ? (
              <Image
                src={project.projectImage}
                alt={project.projectName}
                fill
                onError={() => setImgFailed(true)}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <ProjectBlueprintFallback
                category={project.category}
                name={project.projectName}
              />
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "linear-gradient(to top, color-mix(in oklab, var(--background) 65%, transparent), transparent 55%)",
              }}
            />
          </div>
        </div>

        {/* Header + Content Region */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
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
              {project.category || "Case Study"}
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
            className="mt-4 font-sans text-xl leading-snug font-semibold tracking-tight text-balance transition-colors duration-200 group-hover:text-[var(--primary)]"
            style={{ color: "var(--foreground)" }}
          >
            <Link href={`/projects/${project.slug}`} className="card-link">
              {project.projectName}
            </Link>
          </h3>

          <p
            className="mt-2.5 line-clamp-2 flex-1 font-sans text-sm leading-relaxed text-pretty"
            style={{ color: "var(--muted-foreground)" }}
          >
            {project.projectShortDesc}
          </p>

          {/* Footer Region */}
          <footer
            className="mt-6 flex items-center justify-between gap-3 border-t pt-4"
            style={{ borderColor: "var(--border)" }}
          >
            {project.tags?.length > 0 ? (
              <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                {project.tags.slice(0, 3).map((tag) => (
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
                {project.tags.length > 3 ? (
                  <span
                    className="font-mono text-[0.66rem] tabular-nums"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    +{project.tags.length - 3}
                  </span>
                ) : null}
              </div>
            ) : (
              <span className="label-mono">Production build</span>
            )}

            <span
              aria-hidden="true"
              className="shrink-0 font-mono text-[0.7rem] font-medium transition-colors group-hover:text-[var(--primary)]"
              style={{ color: "var(--foreground)" }}
            >
              Inspect &rarr;
            </span>
          </footer>
        </div>
      </SpotlightCard>
    </div>
  );
}
