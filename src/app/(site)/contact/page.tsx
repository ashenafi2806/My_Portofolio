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
    <div className="space-y-10">
      {/* Page header */}
      <Reveal>
        <div className="space-y-3 border-b border-line pb-10">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
            Contact
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl lg:leading-[1.06]">
            Bring the good idea.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted">
            Share three quick lines and I will reply within a day with clear
            thoughts and a concrete next step.
          </p>
        </div>
      </Reveal>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left — brief intake guide + contact details */}
        <Reveal y={12} className="space-y-6 lg:col-span-5">
          {/* Brief prompts */}
          <div className="space-y-1">
            {BRIEF_PROMPTS.map((prompt, i) => (
              <div
                key={prompt.label}
                className="group flex gap-4 rounded-xl border border-line bg-card p-4 transition hover:border-emerald/50"
              >
                <span className="mt-0.5 font-mono text-xs font-bold tabular-nums text-emerald opacity-60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-ink">
                    {prompt.label}
                  </p>
                  <p className="text-xs leading-relaxed text-muted">
                    {prompt.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact details */}
          <div className="card-surface rounded-2xl border border-line bg-card p-5">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-emerald">
              Direct contact
            </p>
            <div className="space-y-2">
              <CopyEmailButton
                email={profile.email}
                label={profile.email}
                className="w-full justify-between bg-subtle px-4 py-3 text-xs sm:text-sm"
              />
              <div className="flex items-center justify-between gap-2 rounded-lg border border-line bg-subtle px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <MapPin
                    className="h-3.5 w-3.5 text-emerald"
                    aria-hidden="true"
                  />
                  <span>Location</span>
                </span>
                <span className="font-mono text-ink">{profile.location}</span>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-line bg-subtle px-4 py-3 text-xs">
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

            <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-medium">
              <a
                href={profile.githubUrl || "https://github.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-subtle py-2.5 text-ink transition hover:border-emerald hover:text-emerald"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedinUrl || "https://linkedin.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-subtle py-2.5 text-ink transition hover:border-emerald hover:text-emerald"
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
    </div>
  );
}
