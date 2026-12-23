import { ArrowLeft, ArrowRight, ExternalLink, GitBranch, Lock } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Reveal } from "@/components/motion/reveal";
import { ArchitectureFlow } from "@/components/sections/architecture-flow";
import { GalleryLightbox } from "@/components/sections/gallery-lightbox";
import { ErpStackWrapper } from "@/components/three/erp-stack-wrapper";
import { Badge } from "@/components/ui/badge";
import { getProjectBySlug, getProjects } from "@/lib/cms/data";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: project.coverImageUrl ? [{ url: project.coverImageUrl }] : [],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIdx >= 0
      ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? allProjects[(currentIdx + 1) % allProjects.length] : null;

  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-fade",
        "nav-back": "nav-fade",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-fade",
        "nav-back": "nav-fade",
        default: "none",
      }}
      default="none"
    >
      <article className="mx-auto max-w-7xl space-y-12 px-5 py-10 sm:px-8 sm:py-16 lg:px-12">
        {/* Header */}
        <Reveal>
          <header className="space-y-5 border-b border-line pb-10">
            <Link
              href="/projects"
              transitionTypes={["nav-back"]}
              className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-4 py-1.5 text-xs font-medium text-muted transition hover:border-emerald hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Projects</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              {project.badge && <Badge>{project.badge}</Badge>}
              {project.isPrivateRepo && (
                <Badge variant="subtle" className="gap-1">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  Private / Client System
                </Badge>
              )}
            </div>

            <ViewTransition
              name={`project-title-${project.slug}`}
              share="morph"
              default="none"
            >
              <h1 className="max-w-4xl font-display text-3xl font-bold tracking-[-0.04em] leading-[0.98] text-ink sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
            </ViewTransition>
          <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-4 py-2 text-sm font-medium text-ink transition hover:border-emerald"
              >
                <GitBranch className="h-4 w-4" aria-hidden="true" />
                <span>View Repository</span>
              </a>
            ) : (
              project.isPrivateRepo && (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-4 py-2 font-mono text-xs text-muted">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Source Private (Architecture &amp; Walkthrough Below)</span>
                </span>
              )
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-emerald px-4 py-2 text-sm font-semibold text-on-emerald transition hover:bg-emerald-hover"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </header>
      </Reveal>

      {/* Metadata Strip */}
      <Reveal>
        <section className="card-surface grid grid-cols-2 gap-4 rounded-2xl border border-line bg-card p-6 lg:grid-cols-4">
          <div>
            <div className="font-mono text-xs text-muted">MY ROLE</div>
            <div className="mt-1 text-sm font-semibold text-ink">
              {project.role || "Full-Stack Engineer"}
            </div>
          </div>
          <div>
            <div className="font-mono text-xs text-muted">PLATFORMS</div>
            <div className="mt-1 text-sm font-semibold text-ink">
              {project.platforms || "Web Application"}
            </div>
          </div>
          <div>
            <div className="font-mono text-xs text-muted">PRIMARY STACK</div>
            <div className="mt-1 text-sm font-semibold text-ink">
              {(project.stack || []).slice(0, 3).join(", ")}
            </div>
          </div>
          <div>
            <div className="font-mono text-xs text-muted">HIGHLIGHT</div>
            <div className="mt-1 font-mono text-sm font-semibold text-emerald">
              {project.impactHighlight || "Production Delivery"}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Hero Screenshot */}
      {project.coverImageUrl && (
        <Reveal delay={0.08}>
          <ViewTransition
            name={`project-cover-${project.slug}`}
            share="morph"
            default="none"
          >
            <div className="relative aspect-16/9 w-full overflow-hidden rounded-2xl border border-line bg-card">
              <Image
                src={project.coverImageUrl}
                alt={`${project.title} preview`}
                fill
                priority
                sizes="(max-width: 1120px) 100vw, 1120px"
                className="object-cover object-top"
              />
            </div>
          </ViewTransition>
        </Reveal>
      )}

      {/* 8 / 4 Body + Sidebar */}
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {project.problem && (
            <Reveal>
              <section
                id="problem"
                className="card-surface space-y-2 rounded-2xl border border-line bg-card p-6"
              >
                <h2 className="text-lg font-bold text-ink">1. The Problem</h2>
                <p className="text-sm leading-relaxed text-muted">
                  {project.problem}
                </p>
              </section>
            </Reveal>
          )}

          {project.architectureSteps && project.architectureSteps.length > 0 && (
            <Reveal>
              <section
                id="architecture"
                className="card-surface space-y-4 rounded-2xl border border-line bg-card p-6"
              >
                <h2 className="text-lg font-bold text-ink">
                  2. System Architecture
                </h2>
                {project.slug === "textile-erp-ecosystem" ? (
                  project.coverImageUrl ? (
                    <ErpStackWrapper />
                  ) : (
                    <ViewTransition
                      name={`project-cover-${project.slug}`}
                      share="morph"
                      default="none"
                    >
                      <div>
                        <ErpStackWrapper />
                      </div>
                    </ViewTransition>
                  )
                ) : project.coverImageUrl ? (
                  <ArchitectureFlow
                    steps={project.architectureSteps}
                    note={project.architectureNote}
                  />
                ) : (
                  <ViewTransition
                    name={`project-cover-${project.slug}`}
                    share="morph"
                    default="none"
                  >
                    <div>
                      <ArchitectureFlow
                        steps={project.architectureSteps}
                        note={project.architectureNote}
                      />
                    </div>
                  </ViewTransition>
                )}
                {project.solution && (
                  <p className="text-sm leading-relaxed text-muted">
                    {project.solution}
                  </p>
                )}
              </section>
            </Reveal>
          )}

          {project.decisions && project.decisions.length > 0 && (
            <Reveal>
              <section
                id="decisions"
                className="card-surface space-y-3 rounded-2xl border border-line bg-card p-6"
              >
                <h2 className="text-lg font-bold text-ink">
                  3. My Role &amp; Engineering Decisions
                </h2>
                <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-muted">
                  {project.decisions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <Reveal>
              <section id="gallery" className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-ink">
                    4. Project Screenshots
                  </h2>
                  <span className="font-mono text-xs text-muted">
                    Click any image to zoom
                  </span>
                </div>
                <GalleryLightbox
                  title={project.title}
                  items={project.gallery}
                />
              </section>
            </Reveal>
          )}
        </div>

        {/* Sticky Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
          <div className="card-surface space-y-3 rounded-2xl border border-line bg-card p-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
              On This Page
            </h3>
            <ul className="space-y-2 text-sm text-muted">
              {project.problem && (
                <li>
                  <a href="#problem" className="focus-ring rounded transition hover:text-ink">
                    1. The Problem
                  </a>
                </li>
              )}
              {project.architectureSteps &&
                project.architectureSteps.length > 0 && (
                  <li>
                    <a
                      href="#architecture"
                      className="focus-ring rounded transition hover:text-ink"
                    >
                      2. System Architecture
                    </a>
                  </li>
                )}
              {project.decisions && project.decisions.length > 0 && (
                <li>
                  <a href="#decisions" className="focus-ring rounded transition hover:text-ink">
                    3. My Role &amp; Decisions
                  </a>
                </li>
              )}
              {project.gallery && project.gallery.length > 0 && (
                <li>
                  <a href="#gallery" className="focus-ring rounded transition hover:text-ink">
                    4. Project Screenshots
                  </a>
                </li>
              )}
            </ul>
          </div>

          {project.modules &&
            project.modules.filter((m) => m.trim().length > 0).length > 0 && (
              <div className="card-surface space-y-3 rounded-2xl border border-line bg-card p-6">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  Modules &amp; Highlights
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.modules
                    .filter((m) => m.trim().length > 0)
                    .map((mod) => (
                      <Badge key={mod}>{mod}</Badge>
                    ))}
                </div>
              </div>
            )}

          {project.stack &&
            project.stack.filter((t) => t.trim().length > 0).length > 0 && (
              <div className="card-surface space-y-3 rounded-2xl border border-line bg-card p-6">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack
                    .filter((t) => t.trim().length > 0)
                    .map((tech) => (
                      <Badge key={tech} variant="subtle">
                        {tech}
                      </Badge>
                    ))}
                </div>
              </div>
            )}
        </aside>
      </div>

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Case study pagination"
        className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm font-medium"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="focus-ring inline-flex items-center gap-1.5 rounded text-muted transition hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Prev: {prevProject.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {nextProject && (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="focus-ring inline-flex items-center gap-1.5 rounded text-emerald hover:underline"
          >
            <span>Next: {nextProject.title}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </nav>
      </article>
    </ViewTransition>
  );
}
