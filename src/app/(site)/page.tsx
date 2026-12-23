import { ArrowRight, Lock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { TypewriterHeadline } from "@/components/motion/typewriter-headline";
import { ServicesRow } from "@/components/sections/services-row";
import { SkillBarsGroup } from "@/components/sections/skill-bars";
import { SectionHeader } from "@/components/ui/section-header";
import {
  HeroEntrance,
  HeroEntranceItem,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { ArchitectureFlow } from "@/components/sections/architecture-flow";
import { HeroSystemPanel } from "@/components/sections/hero-system-panel";
import { ProjectCard } from "@/components/sections/project-card";
import { Badge } from "@/components/ui/badge";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import {
  getExperiences,
  getProfile,
  getProjects,
  getSkills,
} from "@/lib/cms/data";

export default async function HomePage() {
  const [profile, projects, skills, experiences] = await Promise.all([
    getProfile(),
    getProjects(),
    getSkills(),
    getExperiences(),
  ]);

  const featured = projects.filter((p) => p.featured);
  const flagship = featured[0] ?? projects[0];
  const secondaryFeatured = featured.slice(1, 3);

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
      <div className="space-y-16 sm:space-y-24">
        {/* HERO: Staggered entrance finished in under 1 second */}
        <section className="relative pt-2 sm:pt-4">
          {/* Dot-grid background that fades out at bottom */}
          <div
            className="bg-dot-grid pointer-events-none absolute inset-0 -mx-4 -mt-10 opacity-40 [mask-image:linear-gradient(to_bottom,white_30%,transparent_90%)] sm:-mx-6 lg:-mx-8"
            aria-hidden="true"
          />
          <HeroEntrance className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 space-y-8 lg:col-span-7">
              <HeroEntranceItem>
                {/* Avatar + name + availability badge */}
                <div className="flex items-center gap-4">
                  {profile.avatarUrl ? (
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-emerald/50 shadow-lg shadow-emerald/10 ring-4 ring-emerald/10">
                      <Image
                        src={profile.avatarUrl}
                        alt={profile.fullName}
                        fill
                        sizes="64px"
                        className="object-cover"
                        priority
                      />
                    </div>
                  ) : (
                    <div className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-emerald/50 bg-emerald-tint font-mono text-lg font-bold text-emerald shadow-lg shadow-emerald/10 ring-4 ring-emerald/10">
                      AB
                    </div>
                  )}
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-ink">
                      {profile.fullName}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-muted">
                      <MapPin
                        className="h-3 w-3 text-emerald"
                        aria-hidden="true"
                      />
                      <span>{profile.location || "Addis Ababa, Ethiopia"}</span>
                    </div>
                  </div>
                  <Badge variant="status" className="ml-auto hidden sm:flex">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
                    </span>
                    {profile.availabilityLabel ||
                      "Available for Full-Time SWE Roles"}
                  </Badge>
                </div>
                {/* Mobile availability badge */}
                <div className="mt-3 sm:hidden">
                  <Badge variant="status">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
                    </span>
                    {profile.availabilityLabel ||
                      "Available for Full-Time SWE Roles"}
                  </Badge>
                </div>
              </HeroEntranceItem>

              <HeroEntranceItem className="space-y-5">
                <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl sm:leading-[1.06] lg:text-6xl lg:leading-[1.04]">
                  <TypewriterHeadline prefix="I build" />
                </h1>
                {profile.subheadline && (
                  <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                    {profile.subheadline}
                  </p>
                )}
              </HeroEntranceItem>

              <HeroEntranceItem className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/projects"
                  transitionTypes={["nav-forward"]}
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-emerald px-5 py-3 text-sm font-semibold text-on-emerald transition hover:bg-emerald-hover"
                >
                  <span>View Featured Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  transitionTypes={["nav-forward"]}
                  className="focus-ring inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-medium text-ink transition hover:text-emerald"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </HeroEntranceItem>
            </div>

            <HeroEntranceItem className="min-w-0 lg:col-span-5">
              {/* Radial emerald glow behind the panel */}
              <div className="relative">
                <div
                  className="pointer-events-none absolute -inset-4 rounded-3xl bg-emerald/5 blur-2xl"
                  aria-hidden="true"
                />
                <HeroSystemPanel />
              </div>
            </HeroEntranceItem>
          </HeroEntrance>
        </section>

        {/* WHAT I BUILD — Services Row */}
        <Reveal>
          <div className="mb-6">
            <SectionHeader
              index={1}
              title="What I Build"
              subtitle="Three domains, one working loop — from database schema to mobile UI"
            />
          </div>
          <ServicesRow />
        </Reveal>

        {/* FEATURED CASE STUDIES */}
        <section className="space-y-6">
          <Reveal>
            <SectionHeader
              index={2}
              title="Featured Case Studies"
              subtitle="Selected enterprise ERP, real-time backend, and AI product work"
              right={
                <Link
                  href="/projects"
                  className="focus-ring inline-flex items-center gap-1.5 rounded text-sm font-medium text-emerald hover:underline"
                >
                  <span>View all {projects.length} projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>

          {/* Flagship Bento Card */}
          {flagship && (
            <Reveal>
              <SpotlightCard>
                <Link
                  href={`/projects/${flagship.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="focus-ring group block rounded-2xl p-6 sm:p-8"
                >
                  <div className="grid items-center gap-8 lg:grid-cols-12">
                    <div className="order-2 min-w-0 space-y-4 lg:order-1 lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-2">
                        {flagship.badge && <Badge>{flagship.badge}</Badge>}
                        {flagship.isPrivateRepo && (
                          <Badge variant="subtle" className="gap-1">
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            Private / Client ERP
                          </Badge>
                        )}
                      </div>
                      <ViewTransition
                        name={`project-title-${flagship.slug}`}
                        share="morph"
                        default="none"
                      >
                        <h3 className="text-2xl font-bold tracking-tight text-ink transition group-hover:text-emerald">
                          {flagship.title}
                        </h3>
                      </ViewTransition>
                      <p className="text-sm leading-relaxed text-muted">
                        {flagship.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {(flagship.stack || []).slice(0, 6).map((tech) => (
                          <Badge key={tech}>{tech}</Badge>
                        ))}
                      </div>
                      <div className="inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-emerald">
                        <span>Read Case Study</span>
                        <ArrowRight
                          className="h-4 w-4 transition group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <ViewTransition
                      name={`project-cover-${flagship.slug}`}
                      share="morph"
                      default="none"
                    >
                      <div className="order-1 min-w-0 space-y-3 lg:order-2 lg:col-span-6">
                        <ArchitectureFlow
                          compact
                          steps={flagship.architectureSteps || []}
                          note={flagship.architectureNote}
                        />
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                          {(flagship.modules || []).slice(0, 3).map((mod) => (
                            <div
                              key={mod}
                              className="rounded-lg border border-line bg-subtle p-3 transition group-hover:border-emerald/40"
                            >
                              <div className="font-mono text-xs font-semibold text-ink">
                                {mod}
                              </div>
                              <div className="mt-1 font-mono text-xs text-muted">
                                Core Module
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </ViewTransition>
                  </div>
                </Link>
              </SpotlightCard>
            </Reveal>
          )}

          {/* Secondary Featured 2-Column Row */}
          {secondaryFeatured.length > 0 && (
            <StaggerGrid className="grid gap-6 md:grid-cols-2">
              {secondaryFeatured.map((project) => (
                <StaggerItem key={project.slug}>
                  <ProjectCard project={project} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </section>

        {/* CORE TECHNICAL STACK */}
        <section className="space-y-6">
          <Reveal>
            <SectionHeader index={3} title="Core Technical Stack" />
          </Reveal>
          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((group) => (
              <StaggerItem key={group.group}>
                <SkillBarsGroup
                  group={group.group}
                  items={group.items}
                  className="h-full"
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* EXPERIENCE SNAPSHOT + CTA SPLIT */}
        <Reveal>
          <section className="grid gap-6 lg:grid-cols-12">
            <div className="card-surface rounded-2xl border border-line bg-card p-6 sm:p-8 lg:col-span-7">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span
                      className="font-mono text-xs font-bold tabular-nums text-emerald opacity-70 sm:text-sm"
                      aria-hidden="true"
                    >
                      04&nbsp;/
                    </span>
                    <h2 className="text-lg font-bold text-ink">
                      Experience Snapshot
                    </h2>
                  </div>
                  <Link
                    href="/about"
                    className="focus-ring rounded text-sm font-medium text-emerald hover:underline"
                  >
                    Full timeline →
                  </Link>
                </div>
                <div className="divide-y divide-line rounded-xl border border-line bg-subtle">
                  {experiences.map((exp) => (
                    <div
                      key={`${exp.company}-${exp.period}`}
                      className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="text-sm font-semibold text-ink">
                          {exp.role}
                        </div>
                        <div className="text-xs text-muted">{exp.company}</div>
                      </div>
                      <span className="font-mono text-xs text-muted">
                        {exp.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card-surface rounded-2xl border border-line bg-card p-6 sm:p-8 lg:col-span-5">
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="space-y-2">
                  <h2 className="text-lg font-bold text-ink">
                    Let&apos;s Work Together
                  </h2>
                  <p className="text-sm leading-relaxed text-muted">
                    Open to full-time Software Engineer roles (local &amp;
                    remote). Fast response via email or the contact form.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="focus-ring inline-flex items-center justify-center rounded-lg border border-emerald/40 bg-emerald-tint px-4 py-2.5 text-sm font-semibold text-emerald transition hover:border-emerald hover:bg-emerald hover:text-on-emerald"
                  >
                    Send a Message
                  </Link>
                  <CopyEmailButton email={profile.email} />
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </ViewTransition>
  );
}
