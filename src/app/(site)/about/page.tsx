import { Download, ExternalLink, FileText, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { GitHubContributions } from "@/components/sections/github-contributions";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import {
  getCertificates,
  getEducation,
  getExperiences,
  getProfile,
} from "@/lib/cms/data";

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
    <div className="grid items-start gap-8 lg:grid-cols-12">
      {/* Right Sidebar (Top on Mobile) */}
      <aside
        id="cv"
        className="card-surface space-y-4 rounded-2xl border border-line bg-card p-6 lg:sticky lg:top-24 lg:order-2 lg:col-span-4"
      >
        <div className="relative flex aspect-4/3 w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-subtle">
          {profile.avatarUrl ? (
            <Image
              src={profile.avatarUrl}
              alt={profile.fullName}
              fill
              sizes="(max-width: 1024px) 100vw, 350px"
              className="object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-emerald/40 bg-emerald-tint font-mono text-lg font-bold text-emerald">
                AB
              </span>
              <span className="font-mono text-xs text-muted">
                Upload photo in /studio
              </span>
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <h2 className="text-lg font-bold text-ink">{profile.fullName}</h2>
          <p className="inline-flex items-center gap-1.5 text-xs text-muted">
            <MapPin className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
            <span>{profile.location} (EAT / UTC+3)</span>
          </p>
          <div className="pt-1">
            <CopyEmailButton
              email={profile.email}
              label={profile.email}
              className="w-full justify-between px-3 py-2"
            />
          </div>
        </div>

        <div className="space-y-2.5 pt-2">
          {profile.cvUrl ? (
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald px-4 py-2.5 text-sm font-semibold text-on-emerald transition hover:bg-emerald-hover"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Clean CV (PDF)</span>
            </a>
          ) : (
            <div className="rounded-xl border border-dashed border-line bg-subtle p-4 text-xs text-muted">
              <div className="flex items-center gap-2 font-mono font-semibold text-ink">
                <FileText
                  className="h-3.5 w-3.5 text-emerald"
                  aria-hidden="true"
                />
                <span>CV PDF Slot</span>
              </div>
              <p className="mt-1.5 leading-relaxed">
                Upload your updated CV PDF in Sanity Studio (
                <code className="font-mono text-ink">/studio</code>) to enable
                instant one-click download here.
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 text-sm font-medium">
            <a
              href={profile.githubUrl || "https://github.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-subtle py-2 text-ink transition hover:border-emerald"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.linkedinUrl || "https://linkedin.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-subtle py-2 text-ink transition hover:border-emerald"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="space-y-8 lg:order-1 lg:col-span-8">
        <Reveal>
          <section className="card-surface space-y-3 rounded-2xl border border-line bg-card p-6 sm:p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
              About Me
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {profile.aboutTitle}
            </h1>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {profile.aboutBio}
            </p>
          </section>
        </Reveal>
        {/* 700+ DSA Highlight */}
        <Reveal>
          <div className="card-surface rounded-2xl border border-line bg-card p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
                  Problem Solving &amp; Algorithms
                </p>
                <h2 className="text-xl font-bold text-ink">
                  <AnimatedCounter to={700} suffix="+" /> Algorithmic Problems
                  Solved
                </h2>
                <p className="text-sm leading-relaxed text-muted">
                  Consistent competitive programming practice on LeetCode &amp;
                  Codeforces alongside Google-backed A2SV training.
                </p>
              </div>
              <div className="flex shrink-0 gap-2 text-sm font-medium">
                <a
                  href={profile.leetcodeUrl || "https://leetcode.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-line bg-subtle px-3.5 py-2 text-ink transition hover:border-emerald"
                >
                  <span>LeetCode</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profile.codeforcesUrl || "https://codeforces.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-line bg-subtle px-3.5 py-2 text-ink transition hover:border-emerald"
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
        <section className="space-y-4">
          <Reveal>
            <div className="flex items-center gap-2">
              <span
                className="h-5 w-1 rounded-full bg-emerald"
                aria-hidden="true"
              />
              <h2 className="text-xl font-bold text-ink">Experience</h2>
            </div>
          </Reveal>
          <ExperienceTimeline experiences={experiences} />
        </section>
        {/* Education */}
        <section className="space-y-4">
          <Reveal>
            <div className="flex items-center gap-2">
              <span
                className="h-5 w-1 rounded-full bg-emerald"
                aria-hidden="true"
              />
              <h2 className="text-xl font-bold text-ink">
                Education &amp; Training
              </h2>
            </div>
          </Reveal>
          <StaggerGrid className="grid gap-4 sm:grid-cols-2">
            {education.map((edu) => (
              <StaggerItem key={edu.institution}>
                <div className="card-surface h-full rounded-2xl border border-line bg-card p-6">
                  <div className="space-y-2">
                    <h3 className="text-base font-semibold text-ink">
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
        <section className="space-y-4">
          <Reveal>
            <div className="flex items-center gap-2">
              <span
                className="h-5 w-1 rounded-full bg-emerald"
                aria-hidden="true"
              />
              <h2 className="text-xl font-bold text-ink">Certificates</h2>
            </div>
          </Reveal>
          <StaggerGrid className="grid gap-4 sm:grid-cols-3">
            {certificates.map((cert) => (
              <StaggerItem key={cert.title}>
                <div className="card-surface group h-full rounded-2xl border border-line bg-card p-6 transition hover:border-emerald/50">
                  <div className="flex h-full flex-col space-y-1.5">
                    <h3 className="text-sm font-semibold text-ink">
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
                          className="focus-ring inline-flex items-center gap-1 rounded-lg border border-line bg-subtle px-2.5 py-1.5 font-mono text-xs text-muted transition hover:border-emerald hover:text-emerald"
                        >
                          <svg
                            className="h-3 w-3"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                          View Certificate
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
        <div className="flex justify-end pt-2">
          <Link
            href="/contact"
            className="focus-ring inline-flex items-center gap-2 rounded-lg bg-emerald px-5 py-2.5 text-sm font-semibold text-on-emerald transition hover:bg-emerald-hover"
          >
            Get in Touch →
          </Link>
        </div>
      </div>
    </div>
  );
}
