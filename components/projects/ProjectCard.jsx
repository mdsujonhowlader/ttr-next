"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block border transition-colors"
      style={{ borderColor: "var(--border)" }}
    >
      <div
        className="relative aspect-[4/3] overflow-hidden"
        style={{ background: "var(--muted)" }}
      >
        {project.projectImage ? (
          <Image
            src={project.projectImage}
            alt={project.projectName}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="flex h-full items-center justify-center font-mono text-xs"
            style={{ color: "var(--muted-foreground)" }}
          >
            No image
          </div>
        )}

        <span
          className="absolute top-3 right-3 flex size-8 items-center justify-center border opacity-0 transition-opacity group-hover:opacity-100"
          style={{
            borderColor: "var(--primary)",
            background: "var(--background)",
            color: "var(--primary)",
          }}
        >
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      <div className="p-4">
        <p className="label-mono">{project.category}</p>
        <h3
          className="mt-2 font-sans text-base font-semibold tracking-tight transition-colors group-hover:text-[var(--primary)]"
          style={{ color: "var(--foreground)" }}
        >
          {project.projectName}
        </h3>
        <p
          className="mt-2 font-mono text-[11px] leading-5"
          style={{ color: "var(--muted-foreground)" }}
        >
          {project.projectShortDesc}
        </p>

        {project.tags?.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="border px-2 py-0.5 font-mono text-[10px]"
                style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 3 ? (
              <span
                className="font-mono text-[10px]"
                style={{ color: "var(--muted-foreground)" }}
              >
                +{project.tags.length - 3}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    </Link>
  );
}
