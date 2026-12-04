"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { Project, ProjectCategory } from "@/lib/cms/schemas";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

interface ProjectsBrowserProps {
  projects: Project[];
}

const CATEGORIES: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "erp", label: "Full-Stack & ERP" },
  { id: "backend", label: "Backend & APIs" },
  { id: "mobile", label: "Mobile (Flutter)" },
  { id: "frontend", label: "Frontend & AI" },
];

export function ProjectsBrowser({ projects }: ProjectsBrowserProps) {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState<"all" | ProjectCategory>("all");

  const filtered =
    active === "all"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => {
          const count =
            cat.id === "all"
              ? projects.length
              : projects.filter((p) => p.category === cat.id).length;
          const isActive = active === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(cat.id)}
              className={cn(
                "focus-ring relative cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-medium transition sm:text-sm",
                isActive
                  ? "border-emerald font-semibold text-on-emerald"
                  : "border-line bg-card text-muted hover:border-emerald/60 hover:text-ink"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-[7px] bg-emerald"
                />
              )}
              <span className="relative z-10">
                {cat.label}{" "}
                <span className="font-mono text-xs opacity-80">({count})</span>
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-line bg-card p-10 text-center">
          <p className="font-mono text-sm text-muted">
            No projects matched this filter yet.
          </p>
        </div>
      ) : (
        <motion.div layout={!prefersReducedMotion} className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.slug}
                layout={!prefersReducedMotion}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 0.96, y: -8 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
