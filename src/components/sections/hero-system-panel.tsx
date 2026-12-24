"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { HeroSceneWrapper } from "@/components/three/hero-scene-wrapper";
import type { HeroTabMode } from "@/components/three/hero-core-canvas";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface ArchitectureTrack {
  id: HeroTabMode;
  index: string;
  label: string;
  heading: string;
  summary: string;
  deliverable: string;
  stack: string[];
}

const ARCHITECTURE_TRACKS: ArchitectureTrack[] = [
  {
    id: "erp",
    index: "01",
    label: "ERP & APIs",
    heading: "Modular Backends & RBAC Workflows",
    summary:
      "Multi-role NestJS and Express services backed by Prisma, MySQL, Redis queues, and real-time Socket.IO event synchronization.",
    deliverable: "Textile ERP Ecosystem · AlFerid Hifz System",
    stack: ["NestJS", "TypeScript", "Prisma", "MySQL", "Redis", "Socket.IO"],
  },
  {
    id: "web",
    index: "02",
    label: "Next.js Web",
    heading: "Fast App Router Surfaces & Content Engines",
    summary:
      "Server-rendered React 19 interfaces, structured Sanity CMS workflows, accessible UI systems, and predictable API state.",
    deliverable: "Social Spark · Medical Device ERP Portal",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Redux Toolkit"],
  },
  {
    id: "mobile",
    index: "03",
    label: "Flutter Mobile",
    heading: "Cross-Platform Operations on the Ground",
    summary:
      "Production-oriented Flutter workflows connecting field QA, inventory checkpoints, and attendance tracking via Firebase rules.",
    deliverable: "Textile Factory Companion App",
    stack: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore"],
  },
];

/**
 * Interactive 3D System Core console placed cleanly inside an editorial stage.
 * Zero boxed metric grids or nested pill overload.
 */
export function HeroSystemPanel() {
  const [activeTab, setActiveTab] = useState<HeroTabMode>("erp");

  const active =
    ARCHITECTURE_TRACKS.find((track) => track.id === activeTab) ??
    ARCHITECTURE_TRACKS[0];

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Domain Selector & Architectural Notes */}
      <div className="flex flex-col justify-between gap-6 lg:col-span-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            <span>Architecture Focus</span>
            <span className="text-emerald">03 Domains</span>
          </div>

          <div
            role="tablist"
            aria-label="Engineering architecture domains"
            className="divide-y divide-line border-y border-line"
          >
            {ARCHITECTURE_TRACKS.map((track) => {
              const isSelected = track.id === activeTab;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveTab(track.id);
                    trackEvent("architecture_tab", { domain: track.id });
                  }}
                  className={cn(
                    "focus-ring group relative flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition",
                    isSelected ? "text-ink" : "text-muted hover:text-ink"
                  )}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={cn(
                        "font-mono text-xs tabular-nums transition",
                        isSelected ? "text-emerald" : "text-muted"
                      )}
                    >
                      {track.index}
                    </span>
                    <span className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                      {track.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition",
                      isSelected
                        ? "translate-x-0.5 -translate-y-0.5 text-emerald"
                        : "opacity-40 group-hover:opacity-100"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Domain Context */}
        <motion.div
          key={active.id}
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-4 rounded-2xl bg-card p-6 card-surface"
        >
          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-bold tracking-tight text-ink">
              {active.heading}
            </h3>
            <p className="text-sm leading-relaxed text-muted">
              {active.summary}
            </p>
          </div>

          <div className="border-t border-line pt-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Applied In
            </p>
            <p className="mt-1 font-mono text-xs font-medium text-emerald">
              {active.deliverable}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {active.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-subtle px-2.5 py-1 font-mono text-[11px] text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Tactile Borderless WebGL / Schematic Stage */}
      <div className="relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-3xl border border-line bg-card p-6 card-surface sm:min-h-[360px] lg:col-span-7">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" aria-hidden="true" />
            <span>system.core::{active.id}</span>
          </span>
          <span className="hidden sm:inline">Interactive topology</span>
        </div>

        <div className="relative my-4 h-56 w-full sm:h-68">
          <HeroSceneWrapper activeTab={activeTab} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 font-mono text-[11px] text-muted">
          <span>Clients → Gateway → Core Services → Storage</span>
          <span className="text-emerald">WebGL · Reduced-Motion Safe</span>
        </div>
      </div>
    </div>
  );
}
