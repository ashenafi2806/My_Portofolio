import { ArrowRight, ArrowUpRight, Download, Lock, Terminal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import {
  TrackedExternalLink,
  TrackedLink,
} from "@/components/analytics/tracked-link";
import { formatCvDownloadUrl } from "@/lib/utils";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import {
  HeroEntrance,
  HeroEntranceItem,
  Reveal,
} from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { ArchitectureFlow } from "@/components/sections/architecture-flow";
import { HeroSystemPanel } from "@/components/sections/hero-system-panel";
import { ProjectCard } from "@/components/sections/project-card";
import { ServicesRow } from "@/components/sections/services-row";
import { SectionHeader } from "@/components/ui/section-header";
import {
  getExperiences,
  getProfile,
  getProjects,
  getSkills,
} from "@/lib/cms/data";

const APPROACH_PRINCIPLES = [
  {
    step: "01",
    title: "Model the domain first",
    detail:
      "Start with clean schemas, strict role permissions, and real failure states before polishing the interface.",
  },
  {
    step: "02",
    title: "Keep boundaries clear",
    detail:
      "Modular NestJS APIs, typed contracts, and predictable React or Flutter clients so teams iterate without breaking core flows.",
  },
  {
    step: "03",
    title: "Ship systems that hold up",
    detail:
      "Sub-second perceived response, clean caching, and calm UIs built for daily operational teams.",
  },
];

const MARQUEE_ITEMS = [
  "Systems made reliable",
  "Next.js App Router",
  "NestJS & Prisma APIs",
  "Flutter Mobile Ops",
  "700+ DSA Solved",
  "Addis Ababa · UTC+3",
];

export default async function HomePage() {
  const [profile, projects, skills, experiences] = await Promise.all([
    getProfile(),
    getProjects(),
    getSkills(),
    getExperiences(),
  ]);

  const sortedProjects = [...projects].sort((a, b) => a.order - b.order);
  const featured = sortedProjects.filter((p) => p.featured);
  const flagship =
    featured.find((p) => p.slug === "textile-erp-ecosystem") ??
    featured[0] ??
    sortedProjects[0];
  const secondaryFeatured = featured
    .filter((p) => p.slug !== flagship?.slug)
    .slice(0, 2);

  const primaryExperience = experiences[0];
  const secondaryExperiences = experiences.slice(1, 3);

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
      <div>
        {/* BAND 1: MONUMENTAL EDITORIAL HERO */}
        <section className="relative overflow-hidden bg-canvas pb-12 pt-10 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20">
          <div
            className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,white_25%,transparent_75%)]"
            aria-hidden="true"
          />

          <HeroEntrance className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            {/* Editorial Status Row */}
            <HeroEntranceItem delay={0.02}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                  <span className="h-2 w-2 rounded-full bg-emerald" aria-hidden="true" />
                  <span>
                    {profile.roleEyebrow || "Software Engineer · Full-Stack & Mobile"}
                  </span>
                </div>
                <span className="hidden rounded-full border border-line bg-card px-3.5 py-1 font-mono text-[11px] text-muted sm:inline-flex">
                  {profile.availabilityLabel || "Available for Full-Time SWE Roles"}
                </span>
              </div>
            </HeroEntranceItem>

            {/* Oversized Monumental Opening Display */}
            <HeroEntranceItem delay={0.08} className="mt-8 sm:mt-12">
              <div className="relative">
                {/* Floating architectural tags on desktop — gentle atmospheric drift */}
                <span
                  aria-hidden="true"
                  className="animate-hero-float-slow pointer-events-none absolute -top-5 right-6 hidden -rotate-3 rounded-xl border border-line bg-card px-3 py-1.5 font-mono text-[11px] text-muted card-surface lg:inline-flex"
                >
                  erp-core.ts
                </span>
                <span
                  aria-hidden="true"
                  className="animate-hero-float-delayed pointer-events-none absolute -bottom-4 right-12 hidden rotate-2 rounded-xl border border-line bg-card px-3 py-1.5 font-mono text-[11px] text-emerald card-surface xl:inline-flex"
                >
                  flutter/qa_ops.dart
                </span>

                <h1 className="max-w-5xl font-display text-[clamp(3.15rem,8.4vw,7.4rem)] font-extrabold tracking-[-0.04em] leading-[1.03] text-ink">
                  Systems, made{" "}
                  <span className="font-serif font-normal italic tracking-[-0.01em] text-emerald">
                    reliable.
                  </span>
                </h1>
              </div>
            </HeroEntranceItem>

            {/* Concise Editorial Intro + Primary Actions */}
            <HeroEntranceItem
              delay={0.14}
              className="mt-8 flex flex-col justify-between gap-8 border-t border-line pt-8 lg:mt-12 lg:flex-row lg:items-end"
            >
              <div className="flex max-w-2xl items-start gap-4">
                {profile.avatarUrl && (
                  <div className="relative mt-0.5 h-12 w-12 shrink-0 overflow-hidden rounded-full border border-line bg-subtle">
                    <Image
                      src={profile.avatarUrl}
                      alt={profile.fullName}
                      fill
                      sizes="48px"
                      className="object-cover"
                      priority
                    />
                  </div>
                )}
                <p className="text-base leading-relaxed text-muted sm:text-lg">
                  {profile.subheadline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <TrackedLink
                  href="/projects"
                  transitionTypes={["nav-forward"]}
                  eventName="cta_click"
                  eventParams={{
                    label: "explore_work",
                    destination: "/projects",
                    source: "hero",
                  }}
                  className="focus-ring inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-canvas transition hover:bg-emerald hover:text-on-emerald"
                >
                  <span>Explore my work</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>
                {profile.cvUrl && (
                  <TrackedExternalLink
                    href={formatCvDownloadUrl(profile.cvUrl)}
                    download="Ashenafi_Bizuwork_CV.pdf"
                    eventName="cv_download"
                    eventParams={{ source: "hero" }}
                    className="focus-ring inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3.5 text-sm font-semibold text-ink transition hover:border-emerald hover:text-emerald"
                  >
                    <Download
                      className="h-4 w-4 text-emerald"
                      aria-hidden="true"
                    />
                    <span>Download CV</span>
                  </TrackedExternalLink>
                )}
                <TrackedLink
                  href="/contact"
                  eventName="cta_click"
                  eventParams={{
                    label: "get_in_touch",
                    destination: "/contact",
                    source: "hero",
                  }}
                  className="focus-ring inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-sm font-medium text-muted transition hover:text-emerald"
                >
                  <span>Get in touch</span>
                </TrackedLink>
              </div>
            </HeroEntranceItem>
          </HeroEntrance>

          {/* Editorial Ticker Strip */}
          <div className="relative mt-12 overflow-hidden border-y border-line bg-band/65 py-3.5 sm:mt-16">
            <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.22em] text-muted">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
                  <span>{item}</span>
                  <span className="text-emerald" aria-hidden="true">
                    ·
                  </span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* BAND 2: INTERACTIVE ARCHITECTURE STAGE + 01 / THE APPROACH */}
        <section id="approach" className="bg-band py-16 sm:py-24">
          <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8 lg:px-12">
            {/* Interactive 3D System Stage */}
            <HeroSystemPanel />

            {/* Editorial Manifesto + Verified Engineering Numbers */}
            <div className="grid gap-10 border-t border-line pt-16 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-6 lg:col-span-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
                  <span>01</span>
                  <span aria-hidden="true">/</span>
                  <span>The Approach</span>
                </div>

                <h2 className="font-display text-4xl font-bold tracking-[-0.04em] leading-[0.96] text-ink sm:text-5xl">
                  Less hand-off.
                  <br />
                  More{" "}
                  <span className="font-serif font-normal italic text-muted">
                    momentum.
                  </span>
                </h2>

                <blockquote className="rounded-3xl border border-line bg-card p-6 card-surface">
                  <p className="font-serif text-2xl italic leading-snug text-ink sm:text-[26px]">
                    &ldquo;Software feels straightforward on the surface only when someone did the careful architecture work underneath.&rdquo;
                  </p>
                  <footer className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald" aria-hidden="true" />
                    <span>Addis Ababa University · A2SV Trained</span>
                  </footer>
                </blockquote>
              </div>

              <div className="space-y-4 lg:col-span-7">
                {APPROACH_PRINCIPLES.map((item) => (
                  <Reveal
                    key={item.step}
                    className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-6 card-surface sm:flex-row sm:items-start sm:gap-6"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-subtle font-mono text-xs font-bold text-emerald">
                      {item.step}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted">
                        {item.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}

                {/* Verified Metrics Strip */}
                <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                  <div className="rounded-2xl border border-line bg-card px-5 py-5 card-surface">
                    <div className="font-display text-3xl font-bold tracking-tight text-ink">
                      <AnimatedCounter to={700} suffix="+" />
                    </div>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                      DSA Problems Solved
                    </p>
                  </div>
                  <div className="rounded-2xl border border-line bg-card px-5 py-5 card-surface">
                    <div className="font-display text-3xl font-bold tracking-tight text-ink">
                      <AnimatedCounter to={6} />
                    </div>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                      Shipped Systems
                    </p>
                  </div>
                  <div className="rounded-2xl border border-line bg-card px-5 py-5 card-surface">
                    <div className="font-display text-3xl font-bold tracking-tight text-emerald">
                      <AnimatedCounter to={30} prefix="+" suffix="%" />
                    </div>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                      AI Output Lift
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BAND 3: 02 / WHAT I BUILD */}
        <section id="capabilities" className="bg-canvas py-16 sm:py-24">
          <div className="mx-auto max-w-7xl space-y-12 px-5 sm:px-8 lg:px-12">
            <Reveal>
              <SectionHeader
                index={2}
                eyebrow="What I Build"
                title="From interface to"
                accent="infrastructure."
                subtitle="One full-stack engineering loop covering relational schemas, typed APIs, web products, and mobile clients."
                right={
                  <Link
                    href="/contact"
                    className="focus-ring inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-canvas transition hover:bg-emerald hover:text-on-emerald"
                  >
                    <span>Discuss a role or project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                }
              />
            </Reveal>

            <ServicesRow />
          </div>
        </section>

        {/* BAND 4: 03 / SELECTED SYSTEMS */}
        <section id="work" className="bg-band py-16 sm:py-24">
          <div className="mx-auto max-w-7xl space-y-12 px-5 sm:px-8 lg:px-12">
            <Reveal>
              <SectionHeader
                index={3}
                eyebrow="Selected Systems"
                title="Shipped systems"
                accent="people rely on."
                subtitle="Enterprise ERPs, real-time school operations, AI content engines, and mobile tools."
                right={
                  <Link
                    href="/projects"
                    transitionTypes={["nav-forward"]}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-5 py-2.5 text-xs font-semibold text-ink transition hover:border-emerald hover:text-emerald"
                  >
                    <span>All {projects.length} projects</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                }
              />
            </Reveal>

            {/* Flagship Case Study */}
            {flagship && (
              <Reveal>
                <SpotlightCard className="rounded-3xl">
                  <TrackedLink
                    href={`/projects/${flagship.slug}`}
                    transitionTypes={["nav-forward"]}
                    eventName="project_open"
                    eventParams={{
                      slug: flagship.slug,
                      category: flagship.category,
                      source: "home_flagship",
                    }}
                    className="focus-ring group block rounded-3xl p-6 sm:p-10"
                  >
                    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                      <div className="order-2 min-w-0 space-y-5 lg:order-1 lg:col-span-6">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                          {flagship.badge && (
                            <span className="text-emerald">{flagship.badge}</span>
                          )}
                          {flagship.isPrivateRepo && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-line bg-subtle px-2.5 py-0.5 text-[10px] text-muted">
                              <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                              Private / Client ERP
                            </span>
                          )}
                        </div>

                        <ViewTransition
                          name={`project-title-${flagship.slug}`}
                          share="morph"
                          default="none"
                        >
                          <h3 className="font-display text-2xl font-bold tracking-tight text-ink transition group-hover:text-emerald sm:text-4xl">
                            {flagship.title}
                          </h3>
                        </ViewTransition>

                        <p className="text-sm leading-relaxed text-muted sm:text-base">
                          {flagship.summary}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {(flagship.stack || []).slice(0, 6).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-subtle px-3 py-1 font-mono text-[11px] text-muted"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="inline-flex items-center gap-2 pt-1 text-sm font-semibold text-ink transition group-hover:text-emerald">
                          <span>Read Full Case Study &amp; 3D Architecture</span>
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
                          {flagship.coverImageUrl ? (
                            <div className="relative aspect-16/10 w-full overflow-hidden rounded-2xl border border-line bg-subtle">
                              <Image
                                src={flagship.coverImageUrl}
                                alt={`${flagship.title} preview`}
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                              />
                            </div>
                          ) : (
                            <>
                              <ArchitectureFlow
                                compact
                                steps={flagship.architectureSteps || []}
                                note={flagship.architectureNote}
                              />
                              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                {(flagship.modules || []).slice(0, 3).map((mod) => (
                                  <div
                                    key={mod}
                                    className="rounded-xl border border-line bg-subtle p-3 transition group-hover:border-emerald/40"
                                  >
                                    <div className="font-mono text-xs font-semibold text-ink">
                                      {mod}
                                    </div>
                                    <div className="mt-1 font-mono text-[11px] text-muted">
                                      Core Module
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                      </ViewTransition>
                    </div>
                  </TrackedLink>
                </SpotlightCard>
              </Reveal>
            )}

            {/* Secondary Featured 2-Column Grid */}
            {secondaryFeatured.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2">
                {secondaryFeatured.map((project, idx) => (
                  <Reveal key={project.slug} delay={idx * 0.06}>
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* BAND 5: 04 / EXPERIENCE & CORE TOOLKIT */}
        <section id="experience" className="bg-canvas py-16 sm:py-24">
          <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-8 lg:px-12">
            <Reveal>
              <SectionHeader
                index={4}
                eyebrow="Experience"
                title="Engineering meets"
                accent="real operations."
                subtitle="Production full-stack delivery alongside rigorous Google-backed algorithmic training."
                right={
                  <Link
                    href="/about"
                    className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-5 py-2.5 text-xs font-semibold text-ink transition hover:border-emerald hover:text-emerald"
                  >
                    <span>Full timeline &amp; GitHub activity</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                }
              />
            </Reveal>

            {/* Primary Featured Experience + Secondary Grid */}
            <div className="space-y-5">
              {primaryExperience && (
                <Reveal className="rounded-3xl border border-line-anchor bg-anchor p-7 text-on-anchor sm:p-10">
                  <div className="grid gap-8 lg:grid-cols-12">
                    <div className="space-y-3 lg:col-span-5">
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-emerald">
                        {primaryExperience.period}
                      </span>
                      <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                        {primaryExperience.role}
                      </h3>
                      <p className="font-mono text-xs text-muted-anchor">
                        {primaryExperience.company}
                        {primaryExperience.location
                          ? ` · ${primaryExperience.location}`
                          : ""}
                      </p>
                    </div>
                    <ul className="space-y-2.5 text-sm leading-relaxed text-on-anchor/90 lg:col-span-7">
                      {primaryExperience.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}

              {secondaryExperiences.length > 0 && (
                <div className="grid gap-5 md:grid-cols-2">
                  {secondaryExperiences.map((exp, idx) => (
                    <Reveal
                      key={`${exp.company}-${exp.period}`}
                      delay={idx * 0.06}
                      className="rounded-3xl border border-line bg-card p-7 card-surface"
                    >
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-emerald">
                        {exp.period}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-ink">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-muted">
                        {exp.company}
                        {exp.location ? ` · ${exp.location}` : ""}
                      </p>
                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                        {exp.highlights.slice(0, 2).map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>

            {/* Clean Core Technical Stack Index (Zero arbitrary % bars, adaptive columns) */}
            <div className="space-y-6 border-t border-line pt-12">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
                  05 / Technical Toolkit
                </p>
                <p className="text-xs text-muted">
                  Production technologies across backend, web, and mobile
                </p>
              </div>

              <div
                className={
                  skills.length <= 3
                    ? "grid gap-5 md:grid-cols-3"
                    : "grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
                }
              >
                {skills.map((group) => (
                  <div
                    key={group.group}
                    className="rounded-2xl border border-line bg-card p-6 card-surface"
                  >
                    <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-emerald">
                      {group.group}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-subtle px-3 py-1 font-mono text-xs text-ink"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BAND 6: DARK ANCHOR CREDENTIAL STRIP (Adonia INSA-inspired contrast anchor) */}
        <section className="border-y border-line-anchor bg-anchor py-14 text-on-anchor sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line-anchor bg-canvas/5 text-emerald">
                <Terminal className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald">
                  Foundation · Computer Science &amp; Competitive Programming
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Addis Ababa University &amp; Google-backed A2SV Fellow
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-anchor">
                  B.Sc. in Computer Science paired with 700+ solved problems across LeetCode and Codeforces and daily software delivery.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-emerald px-5 py-3 text-sm font-semibold text-on-emerald transition hover:bg-emerald-hover"
              >
                <span>View Credentials</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {profile.cvUrl && (
                <TrackedExternalLink
                  href={formatCvDownloadUrl(profile.cvUrl)}
                  download="Ashenafi_Bizuwork_CV.pdf"
                  eventName="cv_download"
                  eventParams={{ source: "anchor_band" }}
                  className="focus-ring inline-flex items-center gap-2 rounded-full border border-line-anchor px-5 py-3 text-sm font-medium text-on-anchor transition hover:border-emerald hover:text-emerald"
                >
                  <Download className="h-4 w-4 text-emerald" aria-hidden="true" />
                  <span>Download CV</span>
                </TrackedExternalLink>
              )}
              <Link
                href="/contact"
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-line-anchor px-5 py-3 text-sm font-medium text-on-anchor transition hover:border-emerald hover:text-emerald"
              >
                <span>Get in Touch</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </ViewTransition>
  );
}
