"use client";

import { Cpu, Layers, Smartphone, Terminal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { cn } from "@/lib/utils";

const FOCUS_TABS = [
  {
    id: "backend",
    label: "ERP & APIs",
    icon: Cpu,
    title: "Role-Based ERP & Real-Time Backends",
    stack: ["NestJS", "Node.js", "TypeScript", "Prisma", "MySQL", "Redis", "Socket.IO"],
    highlight: "Textile ERP + AlFerid Hifz Systems",
    detail:
      "Modular REST APIs, JWT RBAC guards, Redis caching, Telegram & payment integrations.",
  },
  {
    id: "web",
    label: "Next.js Web",
    icon: Layers,
    title: "High-Craft React & Next.js Frontends",
    stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Radix UI"],
    highlight: "Social Spark (-2 min/post · +30% output)",
    detail:
      "Accessible component systems, RTK Query caching, schema-validated multi-step workflows.",
  },
  {
    id: "mobile",
    label: "Flutter",
    icon: Smartphone,
    title: "Cross-Platform Mobile Operations",
    stack: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "Material 3"],
    highlight: "Textile Operations Floor App",
    detail:
      "Production, inventory & QA mobile workflows backed by Firestore Security Rules.",
  },
] as const;

export function HeroSystemPanel() {
  const [activeId, setActiveId] =
    useState<(typeof FOCUS_TABS)[number]["id"]>("backend");
  const current =
    FOCUS_TABS.find((t) => t.id === activeId) ?? FOCUS_TABS[0];

  return (
    <div className="flex flex-col justify-between gap-5 rounded-xl border border-line bg-subtle/80 p-5 backdrop-blur-sm">
      {/* Interactive Top Metrics */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-lg border border-line bg-card p-3">
          <div className="font-mono text-lg font-bold text-emerald sm:text-xl">
            <AnimatedCounter to={700} suffix="+" />
          </div>
          <div className="mt-0.5 font-mono text-xs text-muted">DSA Solved</div>
        </div>
        <div className="rounded-lg border border-line bg-card p-3">
          <div className="font-mono text-lg font-bold text-ink sm:text-xl">
            <AnimatedCounter to={6} />
          </div>
          <div className="mt-0.5 font-mono text-xs text-muted">Shipped Apps</div>
        </div>
        <div className="rounded-lg border border-line bg-card p-3">
          <div className="font-mono text-lg font-bold text-ink sm:text-xl">
            <AnimatedCounter to={30} prefix="+" suffix="%" />
          </div>
          <div className="mt-0.5 font-mono text-xs text-muted">AI Output Lift</div>
        </div>
      </div>

      {/* Interactive Focus Switcher */}
      <div className="space-y-3 rounded-xl border border-line bg-card p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
            <Terminal className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
            <span>system.focus</span>
          </span>
          <div className="flex gap-1 rounded-lg border border-line bg-subtle p-1">
            {FOCUS_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={cn(
                    "relative inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 font-mono text-xs transition",
                    isSelected
                      ? "font-semibold text-on-emerald"
                      : "text-muted hover:text-ink"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="hero-focus-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-md bg-emerald"
                    />
                  )}
                  <Icon
                    className="relative z-10 h-3 w-3"
                    aria-hidden="true"
                  />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-2.5 pt-1"
          >
            <div className="text-sm font-semibold text-ink">
              {current.title}
            </div>
            <p className="text-xs leading-relaxed text-muted">
              {current.detail}
            </p>
            <div className="font-mono text-xs font-medium text-emerald">
              → {current.highlight}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {current.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-line bg-subtle px-2 py-0.5 font-mono text-xs text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
