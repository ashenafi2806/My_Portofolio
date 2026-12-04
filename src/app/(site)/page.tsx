import { ArrowRight, Download, Lock } from "lucide-react";
import Link from "next/link";
import { ArchitectureFlow } from "@/components/sections/architecture-flow";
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
    <div className="space-y-16">
      {/* HERO */}
      <section className="rounded-2xl border border-line bg-card p-6 sm:p-10">
        <div className="max-w-3xl space-y-6">
          <Badge variant="status">
            <span
              className="h-2 w-2 rounded-full bg-emerald"
              aria-hidden="true"
            />
            {profile.availabilityLabel || "Available for Full-Time SWE Roles"}
          </Badge>

          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              {profile.roleEyebrow}
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-5xl sm:leading-[1.12]">
              {profile.headline}
            </h1>
            {profile.subheadline && (
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {profile.subheadline}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge>700+ DSA Problems (LeetCode &amp; Codeforces)</Badge>
            <Badge>A2SV Google-Backed Fellow</Badge>
            <Badge>Production ERP &amp; Mobile Systems</Badge>
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald px-5 py-3 text-xs font-semibold text-on-emerald transition hover:bg-emerald-hover"
            >
              <span>View Featured Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={profile.cvUrl || "/about#cv"}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-subtle px-5 py-3 text-xs font-medium text-ink transition hover:border-emerald"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-line bg-card px-5 py-3 text-xs font-medium text-muted transition hover:border-emerald hover:text-ink"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED CASE STUDIES */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight text-ink">
              Featured Case Studies
            </h2>
            <p className="text-sm text-muted">
              Selected enterprise ERP, real-time backend, and AI product work
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald hover:underline"
          >
            <span>View all {projects.length} projects</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Flagship Bento Card */}
        {flagship && (
          <Link
            href={`/projects/${flagship.slug}`}
            className="group block rounded-2xl border border-line bg-card p-6 transition hover:border-emerald sm:p-8"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="order-2 space-y-4 lg:order-1 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  {flagship.badge && <Badge>{flagship.badge}</Badge>}
                  {flagship.isPrivateRepo && (
                    <Badge variant="subtle" className="gap-1">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      Private / Client ERP
                    </Badge>
                  )}
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-ink transition group-hover:text-emerald">
                  {flagship.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {flagship.summary}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(flagship.stack || []).slice(0, 6).map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
                <div className="inline-flex items-center gap-1.5 pt-1 font-mono text-xs font-medium text-emerald">
                  <span>Read Case Study</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="order-1 space-y-3 lg:order-2 lg:col-span-6">
                <ArchitectureFlow
                  compact
                  steps={flagship.architectureSteps || []}
                  note={flagship.architectureNote}
                />
                <div className="grid grid-cols-3 gap-2">
                  {(flagship.modules || []).slice(0, 3).map((mod) => (
                    <div
                      key={mod}
                      className="rounded-lg border border-line bg-subtle p-3"
                    >
                      <div className="font-mono text-xs font-semibold text-ink">
                        {mod}
                      </div>
                      <div className="mt-0.5 text-xs text-muted">
                        Core Module
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Secondary Featured 2-Column Row */}
        {secondaryFeatured.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2">
            {secondaryFeatured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </section>

      {/* CORE TECHNICAL STACK */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight text-ink">
          Core Technical Stack
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div
              key={group.group}
              className="rounded-xl border border-line bg-card p-5"
            >
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
                {group.group}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {group.items.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE SNAPSHOT + CTA SPLIT */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-line bg-card p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-ink">Experience Snapshot</h2>
            <Link
              href="/about"
              className="font-mono text-xs font-medium text-emerald hover:underline"
            >
              Full timeline →
            </Link>
          </div>
          <div className="space-y-3">
            {experiences.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className="flex flex-col justify-between gap-2 rounded-xl border border-line bg-subtle p-4 sm:flex-row sm:items-center"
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

        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-line bg-card p-6 lg:col-span-5">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-ink">
              Let&apos;s Work Together
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Open to full-time Software Engineer roles (local &amp; remote).
              Fast response via email or the contact form.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-emerald px-4 py-2.5 text-xs font-semibold text-on-emerald transition hover:bg-emerald-hover"
            >
              Send a Message
            </Link>
            <CopyEmailButton email={profile.email} />
          </div>
        </div>
      </section>
    </div>
  );
}
