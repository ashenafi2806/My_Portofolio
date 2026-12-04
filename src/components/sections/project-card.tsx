import { ArrowRight, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/cms/schemas";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-line bg-card p-5 transition hover:border-emerald"
    >
      <div className="space-y-4">
        <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl border border-line bg-subtle">
          {project.coverImageUrl ? (
            <Image
              src={project.coverImageUrl}
              alt={`${project.title} screenshot`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full flex-col justify-between p-4">
              <div className="flex items-center justify-between font-mono text-xs text-muted">
                <span>[Architecture Overview]</span>
                <span>{project.platforms}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {(project.modules || []).slice(0, 3).map((mod) => (
                  <div
                    key={mod}
                    className="rounded-lg border border-line bg-card p-2.5 font-mono text-xs text-ink"
                  >
                    {mod}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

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
          <h3 className="text-lg font-bold tracking-tight text-ink transition group-hover:text-emerald">
            {project.title}
          </h3>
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
        <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald">
          <span>Read Case Study</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
