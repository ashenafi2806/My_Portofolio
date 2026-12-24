import {
  ArrowUpRight,
  Download,
  ExternalLink,
  FileText,
  MapPin,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { TrackedExternalLink } from "@/components/analytics/tracked-link";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { GitHubContributions } from "@/components/sections/github-contributions";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { SectionHeader } from "@/components/ui/section-header";
import {
  getCertificates,
  getEducation,
  getExperiences,
  getProfile,
} from "@/lib/cms/data";
import { formatCvDownloadUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About & Experience",
  description:
    "Background, engineering experience at RedFox ICT Solutions and A2SV, Addis Ababa University Computer Science education, certificates, and 700+ algorithmic problems solved.",
};

export default async function AboutPage() {
  const [profile, experiences, education, certificates] = await Promise.all([
    getProfile(),
    getExperiences(),
    getEducation(),
    getCertificates(),
  ]);

  return (
    <div>
      {/* Editorial Intro Band */}
      <section className="bg-canvas pb-12 pt-10 sm:pb-16 sm:pt-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-4xl space-y-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
                01 / Background &amp; Credentials
              </p>
              <h1 className="font-display text-4xl font-bold tracking-[-0.045em] leading-[0.95] text-ink sm:text-6xl lg:text-7xl">
                Engineering with{" "}
                <span className="font-serif font-normal italic text-emerald">
                  clarity.
                </span>
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {profile.aboutTitle}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Sticky Profile + Content Band */}
      <section className="border-t border-line bg-band py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
          {/* Right Sidebar (Top on Mobile) */}
          <aside
            id="cv"
            className="card-surface min-w-0 space-y-5 rounded-3xl border border-line bg-card p-6 lg:sticky lg:top-24 lg:order-2 lg:col-span-4"
          >
            {profile.avatarUrl && (
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-line bg-subtle">
                <Image
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 350px"
                  className="object-cover"
                />
              </div>
            )}

            <div className="space-y-2">
              <h2 className="font-display text-xl font-bold text-ink">
                {profile.fullName}
              </h2>
              <p className="inline-flex items-center gap-1.5 text-xs text-muted">
                <MapPin className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                <span>{profile.location} (EAT / UTC+3)</span>
              </p>
              <div className="pt-1">
                <CopyEmailButton
                  email={profile.email}
                  label={profile.email}
                  trackingSource="about_sidebar"
                  className="w-full justify-between rounded-full px-4 py-2.5"
                />
              </div>
            </div>

            <div className="space-y-3 pt-1">
              {profile.cvUrl ? (
                <TrackedExternalLink
                  href={formatCvDownloadUrl(profile.cvUrl)}
                  download="Ashenafi_Bizuwork_CV.pdf"
                  eventName="cv_download"
                  eventParams={{ source: "about_sidebar" }}
                  className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-semibold text-canvas transition hover:bg-emerald hover:text-on-emerald"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Clean CV (PDF)</span>
                </TrackedExternalLink>
              ) : (
                <div className="rounded-2xl border border-dashed border-line bg-subtle p-4 text-xs text-muted">
                  <div className="flex items-center gap-2 font-mono font-semibold text-ink">
                    <FileText
                      className="h-3.5 w-3.5 text-emerald"
                      aria-hidden="true"
                    />
                    <span>CV PDF Slot</span>
                  </div>
                  <p className="mt-1.5 leading-relaxed">
                    Upload your updated CV PDF in Sanity Studio (
                    <code className="font-mono text-ink">/studio</code>) to
                    enable instant one-click download here.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 text-xs font-medium">
                <a
                  href={profile.githubUrl || "https://github.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-subtle py-2.5 text-ink transition hover:border-emerald"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedinUrl || "https://linkedin.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-subtle py-2.5 text-ink transition hover:border-emerald"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="min-w-0 space-y-10 lg:order-1 lg:col-span-8">
            <Reveal>
              <section className="card-surface space-y-4 rounded-3xl border border-line bg-card p-7 sm:p-9">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
                  Summary
                </p>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  {profile.aboutBio}
                </p>
              </section>
            </Reveal>

            {/* 700+ DSA Anchor Highlight */}
            <Reveal>
              <div className="rounded-3xl border border-line-anchor bg-anchor p-7 text-on-anchor sm:p-8">
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                  <div className="space-y-2">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald">
                      Problem Solving &amp; Algorithms
                    </p>
                    <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      <AnimatedCounter to={700} suffix="+" /> Algorithmic
                      Problems Solved
                    </h2>
                    <p className="max-w-xl text-sm leading-relaxed text-muted-anchor">
                      Consistent competitive programming practice on LeetCode
                      &amp; Codeforces alongside Google-backed A2SV training.
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2 text-xs font-semibold">
                    <a
                      href={profile.leetcodeUrl || "https://leetcode.com"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-emerald px-4 py-2.5 text-on-emerald transition hover:bg-emerald-hover"
                    >
                      <span>LeetCode</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={profile.codeforcesUrl || "https://codeforces.com"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-line-anchor px-4 py-2.5 text-on-anchor transition hover:border-emerald hover:text-emerald"
                    >
                      <span>Codeforces</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* GitHub Contribution Graph */}
            <Reveal>
              <GitHubContributions username="ashenafi2806" />
            </Reveal>

            {/* Experience Timeline */}
            <section className="space-y-6 pt-2">
              <Reveal>
                <SectionHeader
                  index={2}
                  eyebrow="Timeline"
                  title="Production experience"
                />
              </Reveal>
              <ExperienceTimeline experiences={experiences} />
            </section>

            {/* Education */}
            <section className="space-y-6 pt-2">
              <Reveal>
                <SectionHeader
                  index={3}
                  eyebrow="Academic & Fellowship"
                  title="Education &amp; training"
                />
              </Reveal>
              <StaggerGrid className="grid gap-5 sm:grid-cols-2">
                {education.map((edu) => (
                  <StaggerItem key={edu.institution}>
                    <div className="card-surface h-full rounded-3xl border border-line bg-card p-6 sm:p-7">
                      <div className="space-y-2">
                        <h3 className="font-display text-lg font-bold text-ink">
                          {edu.program}
                        </h3>
                        <p className="font-mono text-xs text-emerald">
                          {edu.institution}
                          {edu.period ? ` · ${edu.period}` : ""}
                        </p>
                        {edu.description && (
                          <p className="text-sm leading-relaxed text-muted">
                            {edu.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </section>

            {/* Certificates */}
            <section className="space-y-6 pt-2">
              <Reveal>
                <SectionHeader
                  index={4}
                  eyebrow="Verified Credentials"
                  title="Certificates"
                />
              </Reveal>
              <StaggerGrid className="grid gap-5 sm:grid-cols-3">
                {certificates.map((cert) => (
                  <StaggerItem key={cert.title}>
                    <div className="card-surface group h-full rounded-3xl border border-line bg-card p-6 transition hover:border-emerald/50">
                      <div className="flex h-full flex-col space-y-2">
                        <h3 className="font-display text-base font-bold text-ink">
                          {cert.title}
                        </h3>
                        {cert.issuer && (
                          <p className="font-mono text-xs text-emerald">
                            {cert.issuer}
                          </p>
                        )}
                        {cert.description && (
                          <p className="text-xs leading-relaxed text-muted">
                            {cert.description}
                          </p>
                        )}
                        {cert.link && (
                          <div className="mt-auto pt-3">
                            <a
                              href={cert.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="focus-ring inline-flex items-center gap-1 rounded-full border border-line bg-subtle px-3 py-1.5 font-mono text-[11px] text-muted transition hover:border-emerald hover:text-emerald"
                            >
                              <span>View Certificate</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
