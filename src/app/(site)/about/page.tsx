import { Download, ExternalLink, FileText, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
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
        className="space-y-4 rounded-2xl border border-line bg-card p-6 lg:sticky lg:top-24 lg:order-2 lg:col-span-4"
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
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald px-4 py-2.5 text-xs font-semibold text-on-emerald transition hover:bg-emerald-hover"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Clean CV (PDF)</span>
            </a>
          ) : (
            <div className="rounded-xl border border-dashed border-line bg-subtle p-3.5 text-xs text-muted">
              <div className="flex items-center gap-2 font-mono font-semibold text-ink">
                <FileText className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                <span>CV PDF Slot</span>
              </div>
              <p className="mt-1">
                Upload your updated CV PDF in Sanity Studio (`/studio`) to
                enable instant one-click download here.
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 font-mono text-xs">
            <a
              href={profile.githubUrl || "https://github.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-line bg-subtle py-2 text-ink transition hover:border-emerald"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={profile.linkedinUrl || "https://linkedin.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-line bg-subtle py-2 text-ink transition hover:border-emerald"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="space-y-8 lg:order-1 lg:col-span-8">
        <Reveal y={12}>
          <section className="space-y-3 rounded-2xl border border-line bg-card p-6 sm:p-8">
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
        <Reveal delay={0.05}>
          <SpotlightCard lift={false} className="p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
                  Problem Solving &amp; Algorithms
                </p>
                <h2 className="text-xl font-bold text-ink">
                  <AnimatedCounter to={700} suffix="+" /> Algorithmic Problems
                  Solved
                </h2>
                <p className="text-xs leading-relaxed text-muted">
                  Consistent competitive programming practice on LeetCode &amp;
                  Codeforces alongside Google-backed A2SV training.
                </p>
              </div>
              <div className="flex shrink-0 gap-2 font-mono text-xs">
                <a
                  href={profile.leetcodeUrl || "https://leetcode.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-subtle px-3 py-2 text-ink transition hover:border-emerald"
                >
                  <span>LeetCode</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={profile.codeforcesUrl || "https://codeforces.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-subtle px-3 py-2 text-ink transition hover:border-emerald"
                >
                  <span>Codeforces</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Experience Timeline */}
        <section className="space-y-4">
          <Reveal>
            <h2 className="text-xl font-bold text-ink">Experience</h2>
          </Reveal>
          <StaggerGrid className="space-y-4 border-l-2 border-line pl-5">
            {experiences.map((exp) => (
              <StaggerItem key={`${exp.company}-${exp.period}`}>
                <SpotlightCard lift={false} className="p-5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-ink">
                        {exp.role} · {exp.company}
                      </h3>
                      <span className="font-mono text-xs text-muted">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="list-disc space-y-1 pl-4 text-sm text-muted">
                      {exp.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* Education */}
        <section className="space-y-4">
          <Reveal>
            <h2 className="text-xl font-bold text-ink">
              Education &amp; Training
            </h2>
          </Reveal>
          <StaggerGrid className="grid gap-4 sm:grid-cols-2">
            {education.map((edu) => (
              <StaggerItem key={edu.institution}>
                <SpotlightCard lift={false} className="h-full p-5">
                  <div className="space-y-2">
                    <h3 className="text-base font-semibold text-ink">
                      {edu.program}
                    </h3>
                    <p className="font-mono text-xs text-emerald">
                      {edu.institution}
                      {edu.period ? ` · ${edu.period}` : ""}
                    </p>
                    {edu.description && (
                      <p className="text-xs leading-relaxed text-muted">
                        {edu.description}
                      </p>
                    )}
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* Certificates */}
        <section className="space-y-4">
          <Reveal>
            <h2 className="text-xl font-bold text-ink">Certificates</h2>
          </Reveal>
          <StaggerGrid className="grid gap-4 sm:grid-cols-3">
            {certificates.map((cert) => (
              <StaggerItem key={cert.title}>
                <SpotlightCard lift={false} className="h-full p-4">
                  <div className="space-y-1.5">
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
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        <div className="flex justify-end pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald px-5 py-2.5 text-xs font-semibold text-on-emerald transition hover:bg-emerald-hover active:scale-[0.98]"
          >
            Get in Touch →
          </Link>
        </div>
      </div>
    </div>
  );
}
