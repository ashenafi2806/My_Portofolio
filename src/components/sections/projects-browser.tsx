"use client";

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
                "cursor-pointer rounded-lg border px-3.5 py-2 font-mono text-xs font-medium transition",
                isActive
                  ? "border-emerald bg-emerald font-semibold text-on-emerald"
                  : "border-line bg-card text-muted hover:border-emerald/60 hover:text-ink"
              )}
            >
              {cat.label} ({count})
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
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
