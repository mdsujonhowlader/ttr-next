"use client";

import { FolderOpen } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }) {
  const prefersReducedMotion = useReducedMotion();

  if (!projects || projects.length === 0) {
    return (
      <div className="panel py-20 text-center">
        <FolderOpen
          className="mx-auto size-8"
          style={{ color: "var(--muted-foreground)" }}
          aria-hidden="true"
        />
        <p
          className="mt-4 font-sans text-base font-semibold"
          style={{ color: "var(--foreground)" }}
        >
          No matching projects found
        </p>
        <p
          className="mt-1 font-sans text-sm"
          style={{ color: "var(--muted-foreground)" }}
        >
          Try adjusting your search query, category, or selected technology tag.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <motion.div
          key={project.slug || project.id || index}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: Math.min(index, 6) * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <ProjectCard project={project} index={index + 1} />
        </motion.div>
      ))}
    </div>
  );
}
