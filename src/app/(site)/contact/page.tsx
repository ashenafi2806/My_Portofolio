import { Clock, ExternalLink, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { getProfile } from "@/lib/cms/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Ashenafi Bizuwork for full-time Software Engineer roles or technical discussions.",
};

const BRIEF_PROMPTS = [
  {
    label: "The role or project",
    description: "What you are building, improving, or hiring for.",
  },
  {
    label: "The people",
    description: "Who it serves and what should feel better for them.",
  },
  {
    label: "The timing",
    description: "When you would like to start or need someone by.",
  },
];

export default async function ContactPage() {
  const profile = await getProfile();

  return (
    <div>
      {/* Opening Header */}
      <section className="bg-canvas pb-12 pt-10 sm:pb-16 sm:pt-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-3xl space-y-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
                01 / Contact
              </p>
              <h1 className="font-display text-4xl font-bold tracking-[-0.045em] leading-[0.95] text-ink sm:text-6xl lg:text-7xl">
                Bring the{" "}
                <span className="font-serif font-normal italic text-emerald">
                  good idea.
                </span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Share three quick lines and I will reply within a day with clear
                thoughts and a concrete next step.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Contact Form & Guidance Band */}
      <section className="border-t border-line bg-band py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
          {/* Left — brief intake guide + contact details */}
          <Reveal y={12} className="space-y-6 lg:col-span-5">
            <div className="space-y-2.5">
              {BRIEF_PROMPTS.map((prompt, i) => (
                <div
                  key={prompt.label}
                  className="group flex gap-4 rounded-2xl border border-line bg-card p-5 card-surface transition hover:border-emerald/50"
                >
                  <span className="mt-0.5 font-mono text-xs font-bold tabular-nums text-emerald">
                    0{i + 1}
                  </span>
                  <div className="space-y-1">
                    <p className="font-display text-base font-bold text-ink">
                      {prompt.label}
                    </p>
                    <p className="text-xs leading-relaxed text-muted">
                      {prompt.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="card-surface rounded-3xl border border-line bg-card p-6">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald">
                Direct Contact
              </p>
              <div className="space-y-2.5">
                <CopyEmailButton
                  email={profile.email}
                  label={profile.email}
                  trackingSource="contact_sidebar"
                  className="w-full justify-between rounded-full bg-subtle px-4 py-3 text-xs sm:text-sm"
                />
                <div className="flex items-center justify-between gap-2 rounded-full border border-line bg-subtle px-4 py-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <MapPin
                      className="h-3.5 w-3.5 text-emerald"
                      aria-hidden="true"
                    />
                    <span>Location</span>
                  </span>
                  <span className="font-mono text-ink">{profile.location}</span>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-full border border-line bg-subtle px-4 py-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <Clock
                      className="h-3.5 w-3.5 text-emerald"
                      aria-hidden="true"
                    />
                    <span>Timezone</span>
                  </span>
                  <span className="font-mono text-ink">EAT (UTC+3)</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-semibold">
                <a
                  href={profile.githubUrl || "https://github.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-subtle py-2.5 text-ink transition hover:border-emerald hover:text-emerald"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedinUrl || "https://linkedin.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-subtle py-2.5 text-ink transition hover:border-emerald hover:text-emerald"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right — contact form */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
