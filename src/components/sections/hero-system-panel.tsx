"use client";

import { Cpu, Layers, Smartphone, Terminal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import type { HeroTabMode } from "@/components/three/hero-core-canvas";
import { HeroSceneWrapper } from "@/components/three/hero-scene-wrapper";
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
  const sceneMode: HeroTabMode = activeId === "backend" ? "erp" : activeId;

  return (
    <div className="card-surface overflow-hidden rounded-2xl border border-line bg-card">
      {/* Top Metrics Strip separated by hairline dividers (no nested bordered boxes) */}
      <div className="grid grid-cols-3 divide-x divide-line border-b border-line">
        <div className="min-w-0 px-3 py-4 sm:px-4">
          <div className="font-mono text-lg font-bold text-emerald sm:text-xl">
            <AnimatedCounter to={700} suffix="+" />
          </div>
          <div className="mt-1 font-mono text-xs text-muted">DSA Solved</div>
        </div>
        <div className="min-w-0 px-3 py-4 sm:px-4">
          <div className="font-mono text-lg font-bold text-ink sm:text-xl">
            <AnimatedCounter to={6} />
          </div>
          <div className="mt-1 font-mono text-xs text-muted">Shipped Apps</div>
        </div>
        <div className="min-w-0 px-3 py-4 sm:px-4">
          <div className="font-mono text-lg font-bold text-ink sm:text-xl">
            <AnimatedCounter to={30} prefix="+" suffix="%" />
          </div>
          <div className="mt-1 font-mono text-xs text-muted">AI Lift</div>
        </div>
      </div>

      {/* Morphing System Core WebGL / Fallback Stage */}
      <HeroSceneWrapper activeTab={sceneMode} />

      {/* System Focus Panel */}
      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
            <Terminal className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
            <span>system.focus</span>
          </span>
          <span className="font-mono text-xs text-muted">03 domains</span>
        </div>

        <div
          role="tablist"
          aria-label="Engineering focus areas"
          className="flex flex-wrap gap-1.5 rounded-lg bg-subtle p-1"
        >
          {FOCUS_TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(tab.id)}
                className={cn(
                  "focus-ring relative inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 font-mono text-xs transition",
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
                  className="relative z-10 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-2.5 pt-1"
          >
            <div className="text-sm font-semibold text-ink">
              {current.title}
            </div>
            <p className="text-sm leading-relaxed text-muted">
              {current.detail}
            </p>
            <div className="font-mono text-xs font-medium text-emerald">
              → {current.highlight}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {current.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-subtle px-2.5 py-1 font-mono text-xs text-muted"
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
