"use client";

import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CommandPaletteTrigger } from "@/components/ui/command-palette";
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
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-40 border-b border-line bg-canvas/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="focus-ring group flex items-center gap-2.5 rounded-lg transition"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-card font-mono text-xs font-bold text-emerald transition group-hover:border-emerald">
            AB
          </span>
          <span className="text-sm font-semibold tracking-tight text-ink">
            Ashenafi Bizuwork
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-2 md:flex"
        >
          <div className="mr-2 flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "focus-ring relative rounded-lg px-3 py-1.5 text-sm font-medium transition",
                    active ? "text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg border border-emerald/40 bg-emerald-tint"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </div>
          <CommandPaletteTrigger />
          <ThemeToggle />
          {isExternalCv ? (
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring ml-1 inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-3.5 py-2 text-xs font-medium text-ink transition hover:border-emerald"
            >
              <Download
                className="h-3.5 w-3.5 text-emerald"
                aria-hidden="true"
              />
              Download CV
            </a>
          ) : (
            <Link
              href={cvUrl}
              className="focus-ring ml-1 inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-3.5 py-2 text-xs font-medium text-ink transition hover:border-emerald"
            >
              <Download
                className="h-3.5 w-3.5 text-emerald"
                aria-hidden="true"
              />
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
            className="focus-ring inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-card px-3 text-xs font-medium text-ink transition hover:border-emerald"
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

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-line bg-card md:hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className={cn(
                  "focus-ring rounded-lg px-3 py-2 text-sm font-medium",
                  pathname === "/"
                    ? "bg-subtle font-semibold text-emerald"
                    : "text-muted hover:text-ink",
                )}
              >
                Home
              </Link>
              {NAV_LINKS.map((link) => {
                const active = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "focus-ring rounded-lg px-3 py-2 text-sm font-medium",
                      active
                        ? "bg-subtle font-semibold text-emerald"
                        : "text-muted hover:text-ink",
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              {isExternalCv ? (
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="focus-ring mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-subtle px-4 py-2.5 text-sm font-medium text-ink transition hover:border-emerald"
                >
                  <Download
                    className="h-4 w-4 text-emerald"
                    aria-hidden="true"
                  />
                  Download CV
                </a>
              ) : (
                <Link
                  href={cvUrl}
                  onClick={() => setOpen(false)}
                  className="focus-ring mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-subtle px-4 py-2.5 text-sm font-medium text-ink transition hover:border-emerald"
                >
                  <Download
                    className="h-4 w-4 text-emerald"
                    aria-hidden="true"
                  />
                  Download CV
                </Link>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
