"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import SpotlightCard from "@/components/site/SpotlightCard";

export default function ProjectCard({ project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{ outlineColor: "var(--ring)" }}
    >
      <SpotlightCard as="article" className="flex h-full flex-col">
        <div
          className="relative aspect-[16/11] overflow-hidden border-b"
          style={{ borderColor: "var(--border)", background: "var(--muted)" }}
        >
          {project.projectImage ? (
            <Image
              src={project.projectImage}
              alt={project.projectName}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div
              className="flex h-full items-center justify-center font-mono text-xs"
              style={{ color: "var(--muted-foreground)" }}
            >
              No preview image
            </div>
          )}

          <span
            className="absolute top-3 left-3 rounded-full border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider backdrop-blur-md"
            style={{
              borderColor: "var(--border-strong)",
              background: "color-mix(in oklab, var(--background) 78%, transparent)",
              color: "var(--foreground)",
            }}
          >
            {project.category}
          </span>

          <span
            className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full border opacity-0 transition-all duration-200 group-hover:opacity-100"
            style={{
              borderColor: "var(--primary)",
              background: "var(--primary)",
              color: "var(--primary-foreground)",
            }}
            aria-hidden="true"
          >
            <ArrowUpRight className="size-4" />
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3
            className="font-sans text-lg font-semibold tracking-tight transition-colors duration-200 group-hover:text-[var(--primary)]"
            style={{ color: "var(--foreground)" }}
          >
            {project.projectName}
          </h3>
          <p
            className="mt-2 line-clamp-2 flex-1 font-sans text-sm leading-relaxed text-pretty"
            style={{ color: "var(--muted-foreground)" }}
          >
            {project.projectShortDesc}
          </p>

          {project.tags?.length > 0 ? (
            <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t pt-4" style={{ borderColor: "var(--border)" }}>
              {project.tags.slice(0, 3).map((tag) => (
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
              {project.tags.length > 3 ? (
                <span
                  className="font-mono text-[0.68rem]"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  +{project.tags.length - 3}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>
      </SpotlightCard>
    </Link>
  );
}
