import { ArrowUpRight, Lock } from "lucide-react";
import Image from "next/image";
import { ViewTransition } from "react";
import { TrackedLink } from "@/components/analytics/tracked-link";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import type { Project } from "@/lib/cms/schemas";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <SpotlightCard className="h-full rounded-3xl">
      <TrackedLink
        href={`/projects/${project.slug}`}
        transitionTypes={["nav-forward"]}
        eventName="project_open"
        eventParams={{
          slug: project.slug,
          category: project.category,
          source: "project_card",
        }}
        className="focus-ring group flex h-full flex-col justify-between rounded-3xl p-5 sm:p-6"
      >
        <div className="space-y-5">
          <ViewTransition
            name={`project-cover-${project.slug}`}
            share="morph"
            default="none"
          >
            <div className="relative aspect-16/10 w-full overflow-hidden rounded-2xl border border-line bg-subtle">
              {project.coverImageUrl ? (
                <Image
                  src={project.coverImageUrl}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full flex-col justify-between gap-3 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    <span className="text-emerald">Illustrative Architecture</span>
                    <span>{project.platforms}</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {(project.modules || []).slice(0, 3).map((mod, idx) => (
                      <div
                        key={mod}
                        className="flex flex-col justify-between gap-2 rounded-xl border border-line bg-card p-3"
                      >
                        <span className="font-mono text-[10px] text-emerald">
                          0{idx + 1}
                        </span>
                        <span className="font-mono text-xs font-medium text-ink">
                          {mod}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ViewTransition>

          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
            <div className="flex flex-wrap items-center gap-2 text-muted">
              {project.badge && <span className="text-emerald">{project.badge}</span>}
              {project.isPrivateRepo && (
                <span className="inline-flex items-center gap-1 rounded-full border border-line bg-subtle px-2.5 py-0.5 text-[10px] text-muted">
                  <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                  Private
                </span>
              )}
            </div>
            {project.impactHighlight && (
              <span className="text-emerald">{project.impactHighlight}</span>
            )}
          </div>

          <div className="space-y-2">
            <ViewTransition
              name={`project-title-${project.slug}`}
              share="morph"
              default="none"
            >
              <h3 className="font-display text-xl font-bold tracking-tight text-ink transition group-hover:text-emerald sm:text-2xl">
                {project.title}
              </h3>
            </ViewTransition>
            <p className="line-clamp-2 text-sm leading-relaxed text-muted">
              {project.summary}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
          <div className="flex flex-wrap gap-1.5">
            {(project.stack || []).slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-subtle px-2.5 py-1 font-mono text-[11px] text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-ink transition group-hover:text-emerald">
            <span>Case study</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </TrackedLink>
    </SpotlightCard>
  );
}
