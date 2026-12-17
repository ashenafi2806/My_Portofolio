"use client";

import { Command } from "cmdk";
import {
  BookOpen,
  Copy,
  FileText,
  Home,
  Layers,
  Mail,
  Moon,
  Sun,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

interface CommandItem {
  id: string;
  label: string;
  group: string;
  icon: React.ReactNode;
  action: () => void;
  shortcut?: string;
}

interface CommandPaletteProps {
  email: string;
}

export function CommandPalette({ email }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const close = useCallback(() => setOpen(false), []);

  // Open on ⌘K / Ctrl+K
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      close();
      router.push(href);
    },
    [close, router]
  );

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
    close();
  }, [email, close]);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
    close();
  }, [theme, setTheme, close]);

  const ITEMS: CommandItem[] = [
    {
      id: "home",
      label: "Go Home",
      group: "Navigation",
      icon: <Home className="h-4 w-4" />,
      action: () => navigate("/"),
    },
    {
      id: "projects",
      label: "View Projects",
      group: "Navigation",
      icon: <Layers className="h-4 w-4" />,
      action: () => navigate("/projects"),
    },
    {
      id: "about",
      label: "About Me",
      group: "Navigation",
      icon: <User className="h-4 w-4" />,
      action: () => navigate("/about"),
    },
    {
      id: "contact",
      label: "Contact",
      group: "Navigation",
      icon: <Mail className="h-4 w-4" />,
      action: () => navigate("/contact"),
    },
    {
      id: "copy-email",
      label: copied ? "Email Copied!" : `Copy Email — ${email}`,
      group: "Actions",
      icon: <Copy className="h-4 w-4" />,
      action: copyEmail,
    },
    {
      id: "theme",
      label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
      group: "Actions",
      icon:
        theme === "dark" ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        ),
      action: toggleTheme,
    },
    {
      id: "textile-erp",
      label: "Textile ERP Ecosystem",
      group: "Projects",
      icon: <BookOpen className="h-4 w-4" />,
      action: () => navigate("/projects/textile-erp-ecosystem"),
    },
    {
      id: "alferid",
      label: "AlFerid Hifz Management",
      group: "Projects",
      icon: <BookOpen className="h-4 w-4" />,
      action: () => navigate("/projects/alferid-hifz-management"),
    },
    {
      id: "social-spark",
      label: "Social Spark",
      group: "Projects",
      icon: <BookOpen className="h-4 w-4" />,
      action: () => navigate("/projects/social-spark"),
    },
    {
      id: "org-platform",
      label: "Organization Application Platform",
      group: "Projects",
      icon: <BookOpen className="h-4 w-4" />,
      action: () => navigate("/projects/organization-application-platform"),
    },
    {
      id: "medical-erp",
      label: "Medical Device ERP Website",
      group: "Projects",
      icon: <BookOpen className="h-4 w-4" />,
      action: () => navigate("/projects/medical-device-erp-website"),
    },
    {
      id: "cv",
      label: "Download CV",
      group: "Actions",
      icon: <FileText className="h-4 w-4" />,
      action: () => navigate("/about#cv"),
    },
  ];

  const groups = Array.from(new Set(ITEMS.map((i) => i.group)));

  return (
    <>
      {/* Keyboard shortcut hint in navbar — rendered via portal in layout */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh]"
            onClick={close}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-canvas/70 backdrop-blur-sm" />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-card shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Command
                className="[&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2"
                loop
              >
                {/* Search input */}
                <div className="flex items-center gap-3 border-b border-line px-4 py-3">
                  <svg
                    className="h-4 w-4 shrink-0 text-muted"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <Command.Input
                    autoFocus
                    placeholder="Search commands, projects, pages…"
                    className="flex-1 bg-transparent font-sans text-sm text-ink outline-none placeholder:text-muted"
                  />
                  <kbd className="hidden rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-xs text-muted sm:block">
                    ESC
                  </kbd>
                </div>

                {/* Results */}
                <Command.List className="max-h-80 overflow-y-auto p-2">
                  <Command.Empty className="px-4 py-8 text-center font-mono text-sm text-muted">
                    No results found.
                  </Command.Empty>

                  {groups.map((group) => (
                    <Command.Group key={group} heading={group}>
                      {ITEMS.filter((i) => i.group === group).map((item) => (
                        <Command.Item
                          key={item.id}
                          value={item.label}
                          onSelect={item.action}
                          className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted transition-colors aria-selected:bg-emerald-tint aria-selected:text-ink"
                        >
                          <span className="text-muted aria-selected:text-emerald">
                            {item.icon}
                          </span>
                          <span className="flex-1">{item.label}</span>
                        </Command.Item>
                      ))}
                    </Command.Group>
                  ))}
                </Command.List>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-line px-4 py-2">
                  <div className="flex items-center gap-3 font-mono text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <kbd className="rounded border border-line bg-subtle px-1 py-0.5">↑↓</kbd>
                      navigate
                    </span>
                    <span className="flex items-center gap-1">
                      <kbd className="rounded border border-line bg-subtle px-1 py-0.5">↵</kbd>
                      select
                    </span>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    ⌘K to open
                  </span>
                </div>
              </Command>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Small trigger button to show in the navbar */
export function CommandPaletteTrigger() {
  return (
    <button
      type="button"
      onClick={() => {
        // Dispatch a synthetic keydown to open the palette
        document.dispatchEvent(
          new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true })
        );
      }}
      className="focus-ring hidden items-center gap-1.5 rounded-lg border border-line bg-card px-3 py-1.5 font-mono text-xs text-muted transition hover:border-emerald hover:text-ink lg:flex"
      aria-label="Open command palette"
    >
      <svg
        className="h-3 w-3"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <span>Search…</span>
      <kbd className="rounded bg-subtle px-1 py-0.5">⌘K</kbd>
    </button>
  );
}
