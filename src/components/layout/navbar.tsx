"use client";

import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CommandPaletteTrigger } from "@/components/ui/command-palette";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { trackEvent } from "@/lib/analytics";
import { cn, formatCvDownloadUrl } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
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
  const downloadHref = isExternalCv ? formatCvDownloadUrl(cvUrl) : cvUrl;

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-40 bg-canvas/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="focus-ring group flex items-baseline gap-2 rounded-full px-1 py-1 transition"
        >
          <span className="font-serif text-2xl italic tracking-tight text-ink transition group-hover:text-emerald sm:text-[26px]">
            Ashenafi
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-muted sm:inline">
            SWE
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
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "focus-ring relative rounded-full px-4 py-1.5 text-sm font-medium transition",
                    active ? "text-ink" : "text-muted hover:text-ink"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full border border-line bg-subtle"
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
              href={downloadHref}
              download="Ashenafi_Bizuwork_CV.pdf"
              onClick={() =>
                trackEvent("cv_download", { source: "navbar_desktop" })
              }
              className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-line bg-card/85 px-4 py-2 text-xs font-semibold text-ink transition hover:border-emerald hover:text-emerald"
            >
              <Download
                className="h-3.5 w-3.5 text-emerald"
                aria-hidden="true"
              />
              <span>Download CV</span>
            </a>
          ) : (
            <Link
              href={downloadHref}
              onClick={() =>
                trackEvent("cv_download", { source: "navbar_desktop" })
              }
              className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-line bg-card/85 px-4 py-2 text-xs font-semibold text-ink transition hover:border-emerald hover:text-emerald"
            >
              <Download
                className="h-3.5 w-3.5 text-emerald"
                aria-hidden="true"
              />
              <span>CV</span>
            </Link>
          )}

          <Link
            href="/contact"
            onClick={() =>
              trackEvent("cta_click", {
                label: "lets_talk",
                destination: "/contact",
                source: "navbar_desktop",
              })
            }
            className="focus-ring ml-0.5 inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold tracking-tight text-canvas transition hover:bg-emerald hover:text-on-emerald"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="focus-ring inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-card px-3.5 text-xs font-medium text-ink transition hover:border-emerald"
          >
            {open ? (
              <>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu className="h-3.5 w-3.5" aria-hidden="true" />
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
            <div className="flex flex-col gap-1.5 px-5 py-5">
              {NAV_LINKS.map((link, idx) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "focus-ring flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium",
                      active
                        ? "bg-subtle font-semibold text-emerald"
                        : "text-muted hover:text-ink"
                    )}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[11px] text-muted">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}

              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-4">
                {isExternalCv ? (
                  <a
                    href={downloadHref}
                    download="Ashenafi_Bizuwork_CV.pdf"
                    onClick={() => {
                      trackEvent("cv_download", { source: "navbar_mobile" });
                      setOpen(false);
                    }}
                    className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-subtle px-4 py-2.5 text-xs font-medium text-ink transition hover:border-emerald"
                  >
                    <Download
                      className="h-3.5 w-3.5 text-emerald"
                      aria-hidden="true"
                    />
                    <span>Download CV</span>
                  </a>
                ) : (
                  <Link
                    href={downloadHref}
                    onClick={() => {
                      trackEvent("cv_download", { source: "navbar_mobile" });
                      setOpen(false);
                    }}
                    className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-subtle px-4 py-2.5 text-xs font-medium text-ink transition hover:border-emerald"
                  >
                    <Download
                      className="h-3.5 w-3.5 text-emerald"
                      aria-hidden="true"
                    />
                    <span>Download CV</span>
                  </Link>
                )}

                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-canvas transition hover:bg-emerald hover:text-on-emerald"
                >
                  <span>Let&apos;s talk</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
