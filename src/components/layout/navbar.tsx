"use client";

import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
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
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-2.5 transition"
        >
          <motion.span
            whileHover={{ rotate: -4, scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-card font-mono text-xs font-bold text-emerald transition group-hover:border-emerald"
          >
            AB
          </motion.span>
          <span className="text-sm font-semibold tracking-tight text-ink">
            Ashenafi Bizuwork
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-2 md:flex"
        >
          <div className="mr-2 flex items-center gap-1 rounded-xl border border-line bg-card/70 p-1">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-lg px-3 py-1.5 text-xs font-medium transition",
                    active ? "text-ink" : "text-muted hover:text-ink"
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
          <ThemeToggle />
          {isExternalCv ? (
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg bg-emerald px-3.5 py-2 text-xs font-semibold text-on-emerald transition hover:bg-emerald-hover"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download CV
            </motion.a>
          ) : (
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <Link
                href={cvUrl}
                className="ml-1 inline-flex items-center gap-1.5 rounded-lg bg-emerald px-3.5 py-2 text-xs font-semibold text-on-emerald transition hover:bg-emerald-hover"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download CV
              </Link>
            </motion.div>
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
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
