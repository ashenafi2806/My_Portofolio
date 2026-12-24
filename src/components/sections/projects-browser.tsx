"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import type { Project, ProjectCategory } from "@/lib/cms/schemas";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

interface ProjectsBrowserProps {
  projects: Project[];
}

const CATEGORIES: {
  id: "all" | ProjectCategory;
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "all",
    label: "All",
    icon: (
      <svg
        className="h-3.5 w-3.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
        />
      </svg>
    ),
  },
  {
    id: "erp",
    label: "Full-Stack & ERP",
    icon: (
      <svg
        className="h-3.5 w-3.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z"
        />
      </svg>
    ),
  },
  {
    id: "backend",
    label: "Backend & APIs",
    icon: (
      <svg
        className="h-3.5 w-3.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
        />
      </svg>
    ),
  },
  {
    id: "mobile",
    label: "Mobile (Flutter)",
    icon: (
      <svg
        className="h-3.5 w-3.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
        />
      </svg>
    ),
  },
  {
    id: "frontend",
    label: "Frontend & AI",
    icon: (
      <svg
        className="h-3.5 w-3.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
        />
      </svg>
    ),
  },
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
      {/* Filter tabs */}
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
              onClick={() => {
                setActive(cat.id);
                trackEvent("project_filter", { category: cat.id });
              }}
              className={cn(
                "focus-ring relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm",
                isActive
                  ? "border-emerald font-semibold text-on-emerald"
                  : "border-line bg-card text-muted hover:border-emerald/60 hover:text-ink",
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
                  className="absolute inset-0 rounded-full bg-emerald"
                />
              )}
              <span className="relative z-10 shrink-0">{cat.icon}</span>
              <span className="relative z-10">{cat.label}</span>
              <span className="relative z-10 font-mono text-xs opacity-70">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results summary */}
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs text-muted">
          Showing{" "}
          <span className="font-semibold text-ink">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "project" : "projects"}
          {active !== "all" && (
            <>
              {" "}
              in{" "}
              <span className="text-emerald">
                {CATEGORIES.find((c) => c.id === active)?.label}
              </span>
            </>
          )}
        </p>
        {active !== "all" && (
          <button
            type="button"
            onClick={() => setActive("all")}
            className="focus-ring font-mono text-xs text-muted transition hover:text-emerald"
          >
            Clear filter ×
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-line bg-card p-10 text-center">
          <p className="font-mono text-sm text-muted">
            No projects matched this filter yet.
          </p>
        </div>
      ) : (
        <motion.div
          layout={!prefersReducedMotion}
          className="grid gap-6 md:grid-cols-2"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.slug}
                layout={!prefersReducedMotion}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.96, y: 12 }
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
