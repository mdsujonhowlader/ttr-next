"use client";

import { FolderOpen } from "lucide-react";
import { motion } from "motion/react";

import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }) {
  if (!projects || projects.length === 0) {
    return (
      <div className="panel py-20 text-center">
        <FolderOpen className="mx-auto size-7" style={{ color: "var(--muted-foreground)" }} />
        <p className="mt-4 font-sans text-sm font-medium" style={{ color: "var(--foreground)" }}>
          No projects found
        </p>
        <p className="font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
          Try adjusting your filters or search query.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.05 } },
      }}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {projects.map((project, index) => (
        <motion.div
          key={project.slug || project.id || index}
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.4, ease: "easeOut" },
            },
          }}
        >
          <ProjectCard project={project} />
        </motion.div>
      ))}
    </motion.div>
  );
}
