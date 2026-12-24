import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";
import {
  TrackedExternalLink,
  TrackedLink,
} from "@/components/analytics/tracked-link";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { formatCvDownloadUrl } from "@/lib/utils";

interface FooterProps {
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  leetcodeUrl?: string;
  codeforcesUrl?: string;
  cvUrl?: string;
}

export function Footer({
  email,
  githubUrl,
  linkedinUrl,
  leetcodeUrl,
  codeforcesUrl,
  cvUrl = "/about#cv",
}: FooterProps) {
  const isExternalCv = cvUrl.startsWith("http") || cvUrl.endsWith(".pdf");
  const downloadHref = isExternalCv ? formatCvDownloadUrl(cvUrl) : cvUrl;

  return (
    <footer className="border-t border-line bg-band text-ink">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 sm:pt-24 lg:px-12">
        {/* Top Editorial CTA Row */}
        <div className="flex flex-col justify-between gap-8 border-b border-line pb-14 lg:flex-row lg:items-end">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" aria-hidden="true" />
              <span>Available for full-time SWE roles</span>
            </div>
            <h2 className="font-display text-4xl font-bold tracking-[-0.04em] leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
              Have a team or
              <br />
              system{" "}
              <span className="font-serif font-normal italic text-emerald">
                in mind?
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <CopyEmailButton
              email={email}
              label={email}
              trackingSource="footer"
              className="rounded-full border-line bg-card px-5 py-3 text-xs sm:text-sm"
            />
            <TrackedLink
              href="/contact"
              eventName="cta_click"
              eventParams={{
                label: "start_conversation",
                destination: "/contact",
                source: "footer",
              }}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas transition hover:bg-emerald hover:text-on-emerald"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
          </div>
        </div>

        {/* Structured Directory Columns */}
        <div className="grid gap-10 border-b border-line py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              01 · Explore
            </p>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link href="/#approach" className="focus-ring rounded transition hover:text-ink">
                  The Approach
                </Link>
              </li>
              <li>
                <Link href="/#capabilities" className="focus-ring rounded transition hover:text-ink">
                  What I Build
                </Link>
              </li>
              <li>
                <Link href="/#work" className="focus-ring rounded transition hover:text-ink">
                  Selected Systems
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="focus-ring rounded transition hover:text-ink">
                  Experience
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              02 · Pages
            </p>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link href="/" className="focus-ring rounded transition hover:text-ink">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/projects" className="focus-ring rounded transition hover:text-ink">
                  Projects Archive
                </Link>
              </li>
              <li>
                <Link href="/about" className="focus-ring rounded transition hover:text-ink">
                  About &amp; Credentials
                </Link>
              </li>
              <li>
                <Link href="/contact" className="focus-ring rounded transition hover:text-ink">
                  Contact Form
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              03 · Profiles
            </p>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1 rounded transition hover:text-ink"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1 rounded transition hover:text-ink"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              {leetcodeUrl && (
                <li>
                  <a
                    href={leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1 rounded transition hover:text-ink"
                  >
                    <span>LeetCode</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              )}
              {codeforcesUrl && (
                <li>
                  <a
                    href={codeforcesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1 rounded transition hover:text-ink"
                  >
                    <span>Codeforces</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              04 · Resume &amp; Base
            </p>
            <p className="text-sm leading-relaxed text-muted">
              Full-Stack &amp; Mobile SWE based in Addis Ababa (EAT / UTC+3), open to local and remote engineering teams.
            </p>
            {isExternalCv ? (
              <TrackedExternalLink
                href={downloadHref}
                download="Ashenafi_Bizuwork_CV.pdf"
                eventName="cv_download"
                eventParams={{ source: "footer" }}
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-xs font-semibold text-ink transition hover:border-emerald hover:text-emerald"
              >
                <Download className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                <span>Download Clean CV</span>
              </TrackedExternalLink>
            ) : (
              <TrackedLink
                href={downloadHref}
                eventName="cv_download"
                eventParams={{ source: "footer" }}
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-xs font-semibold text-ink transition hover:border-emerald hover:text-emerald"
              >
                <Download className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                <span>View CV &amp; Resume</span>
              </TrackedLink>
            )}
          </div>
        </div>

        {/* Monumental Subtle Footer Wordmark */}
        <div className="overflow-hidden py-8 select-none" aria-hidden="true">
          <p className="font-display text-center text-[clamp(2.5rem,9vw,7.5rem)] font-bold tracking-[-0.05em] leading-[0.88] text-ink/10">
            Ashenafi{" "}
            <span className="font-serif font-normal italic">Bizuwork</span>
          </p>
        </div>

        {/* Bottom Copyright & Back-to-top */}
        <div className="flex flex-col items-start justify-between gap-4 pt-4 text-xs text-muted sm:flex-row sm:items-center">
          <p>© 2026 Ashenafi Bizuwork · Addis Ababa, Ethiopia (UTC+3)</p>
          <a
            href="#top"
            className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink transition hover:border-emerald hover:text-emerald"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
