"use client";

import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

interface NavbarProps {
  cvUrl?: string;
}

export function Navbar({ cvUrl = "/about#cv" }: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isExternalCv = cvUrl.startsWith("http") || cvUrl.endsWith(".pdf");

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 transition hover:opacity-90"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-card font-mono text-xs font-bold text-emerald">
            AB
          </span>
          <span className="text-sm font-semibold tracking-tight text-ink">
            Ashenafi Bizuwork
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition",
                  active ? "text-emerald" : "text-muted hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <ThemeToggle />
          {isExternalCv ? (
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald px-3.5 py-2 text-xs font-semibold text-on-emerald transition hover:bg-emerald-hover"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download CV
            </a>
          ) : (
            <Link
              href={cvUrl}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald px-3.5 py-2 text-xs font-semibold text-on-emerald transition hover:bg-emerald-hover"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download CV
            </Link>
          )}
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-card px-3 font-mono text-xs font-medium text-ink"
          >
            {open ? (
              <>
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu className="h-4 w-4" aria-hidden="true" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-line bg-card px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-md px-3 py-2 font-mono text-xs",
                pathname === "/"
                  ? "bg-subtle font-semibold text-emerald"
                  : "text-muted hover:text-ink"
              )}
            >
              / Home
            </Link>
            {NAV_LINKS.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 font-mono text-xs",
                    active
                      ? "bg-subtle font-semibold text-emerald"
                      : "text-muted hover:text-ink"
                  )}
                >
                  / {link.label}
                </Link>
              );
            })}
            <Link
              href="/about#cv"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald px-4 py-2.5 text-xs font-semibold text-on-emerald"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download CV (PDF)
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
