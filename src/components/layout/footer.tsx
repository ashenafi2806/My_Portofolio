import Link from "next/link";
import { CopyEmailButton } from "@/components/ui/copy-email-button";

interface FooterProps {
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export function Footer({ email, githubUrl, linkedinUrl }: FooterProps) {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>© 2026 Ashenafi Bizuwork · Addis Ababa (EAT / UTC+3)</p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded transition hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded transition hover:text-ink"
          >
            LinkedIn
          </a>
          <Link href="/contact" className="focus-ring rounded transition hover:text-ink">
            Contact
          </Link>
          <CopyEmailButton
            email={email}
            label={email}
            className="border-0 bg-transparent px-0 py-0 text-xs font-normal text-muted hover:text-emerald"
          />
        </div>
      </div>
    </footer>
  );
}
