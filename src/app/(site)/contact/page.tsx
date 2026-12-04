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

export default async function ContactPage() {
  const profile = await getProfile();

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <Reveal y={12} className="space-y-4 lg:col-span-5">
        <div className="card-surface rounded-2xl border border-line bg-card p-6 sm:p-8">
          <div className="space-y-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
            Contact
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Get in Touch
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            Looking for a Full-Stack or Mobile Software Engineer? Send a message
            here or reach out directly by email.
          </p>

          <div className="space-y-2.5 pt-2">
            <CopyEmailButton
              email={profile.email}
              label={profile.email}
              className="w-full justify-between bg-subtle px-4 py-3 text-xs sm:text-sm"
            />

            <div className="flex items-center justify-between gap-2 rounded-lg border border-line bg-subtle px-4 py-3 text-xs">
              <span className="inline-flex items-center gap-1.5 text-muted">
                <MapPin className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                <span>Location</span>
              </span>
              <span className="font-mono text-ink">{profile.location}</span>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-lg border border-line bg-subtle px-4 py-3 text-xs">
              <span className="inline-flex items-center gap-1.5 text-muted">
                <Clock className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                <span>Timezone</span>
              </span>
              <span className="font-mono text-ink">EAT (UTC+3)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 text-sm font-medium">
            <a
              href={profile.githubUrl || "https://github.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-subtle py-2.5 text-ink transition hover:border-emerald"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.linkedinUrl || "https://linkedin.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-subtle py-2.5 text-ink transition hover:border-emerald"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.06} className="lg:col-span-7">
        <ContactForm />
      </Reveal>
    </div>
  );
}
