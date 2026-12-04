import { ArrowRight, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/cms/schemas";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <SpotlightCard className="h-full">
      <Link
        href={`/projects/${project.slug}`}
        transitionTypes={["nav-forward"]}
        className="focus-ring group flex h-full flex-col justify-between rounded-2xl p-6"
      >
        <div className="space-y-4">
          <ViewTransition
            name={`project-cover-${project.slug}`}
            share="morph"
            default="none"
          >
            <div
              className={
                project.coverImageUrl
                  ? "relative aspect-16/10 w-full overflow-hidden rounded-xl border border-line bg-subtle"
                  : "relative min-h-44 w-full overflow-hidden rounded-xl border border-line bg-subtle sm:aspect-16/10"
              }
            >
              {project.coverImageUrl ? (
                <Image
                  src={project.coverImageUrl}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full flex-col justify-between gap-3 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted">
                    <span className="uppercase tracking-wider text-emerald">
                      Architecture Summary
                    </span>
                    <span>{project.platforms}</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {(project.modules || []).slice(0, 3).map((mod) => (
                      <div
                        key={mod}
                        className="min-w-0 rounded-lg border border-line bg-card p-2.5 font-mono text-xs text-ink"
                      >
                        {mod}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ViewTransition>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {project.badge && <Badge>{project.badge}</Badge>}
              {project.isPrivateRepo && (
                <Badge variant="subtle" className="gap-1">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  Private System
                </Badge>
              )}
            </div>
            {project.impactHighlight && (
              <span className="font-mono text-xs font-medium text-emerald">
                {project.impactHighlight}
              </span>
            )}
          </div>

          <div className="space-y-2">
            <ViewTransition
              name={`project-title-${project.slug}`}
              share="morph"
              default="none"
            >
              <h3 className="text-lg font-bold tracking-tight text-ink transition group-hover:text-emerald">
                {project.title}
              </h3>
            </ViewTransition>
            <p className="line-clamp-3 text-sm leading-relaxed text-muted">
              {project.summary}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(project.stack || []).slice(0, 4).map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
          <div className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald">
            <span>Read Case Study</span>
            <ArrowRight
              className="h-4 w-4 transition group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </SpotlightCard>
  );
}
