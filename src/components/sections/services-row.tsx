"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const SERVICES = [
  {
    id: "erp",
    index: "01",
    label: "ERP & APIs",
    title: "Role-Based ERP & Real-Time Backends",
    description:
      "Modular NestJS and Node.js REST APIs with JWT RBAC, Redis caching, Socket.IO real-time events, and Prisma/MySQL data layers — built for factory floors, schools, and enterprise workflows.",
    capabilities: [
      "Modular REST API architecture",
      "JWT authentication & RBAC",
      "Redis caching & queue",
      "Real-time Socket.IO events",
      "Prisma + MySQL / MariaDB",
    ],
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z"
        />
      </svg>
    ),
  },
  {
    id: "web",
    index: "02",
    label: "Next.js Web",
    title: "High-Craft React & Next.js Frontends",
    description:
      "Accessible component systems with Next.js App Router, React 19, TypeScript, Tailwind CSS, and RTK Query — from AI content tools to multi-step application portals.",
    capabilities: [
      "Next.js App Router & RSC",
      "React 19 + TypeScript",
      "Tailwind CSS design systems",
      "Redux Toolkit / RTK Query",
      "Radix UI + accessibility",
    ],
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3"
        />
      </svg>
    ),
  },
  {
    id: "mobile",
    index: "03",
    label: "Flutter Mobile",
    title: "Cross-Platform Mobile Operations",
    description:
      "Production-grade Flutter apps with Firebase Auth, Cloud Firestore Security Rules, and Material 3 — built for factory floor operations, QA inspections, and role-scoped mobile workflows.",
    capabilities: [
      "Flutter + Dart (Android & iOS)",
      "Firebase Auth & Firestore",
      "Material 3 design system",
      "Role-based access control",
      "Offline-ready state management",
    ],
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
        />
      </svg>
    ),
  },
] as const;

type ServiceId = (typeof SERVICES)[number]["id"];

export function ServicesRow() {
  const [active, setActive] = useState<ServiceId>("erp");
  const prefersReducedMotion = useReducedMotion();
  const current = SERVICES.find((s) => s.id === active)!;

  return (
    <section className="space-y-6">
      {/* Tab selectors */}
      <div className="grid grid-cols-3 overflow-hidden rounded-2xl border border-line bg-card">
        {SERVICES.map((service) => {
          const isActive = service.id === active;
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => setActive(service.id)}
              className={cn(
                "focus-ring group relative flex flex-col gap-2 border-r border-line p-5 text-left transition last:border-r-0 sm:p-6",
                isActive ? "bg-subtle" : "hover:bg-subtle/60",
              )}
            >
              {/* Active indicator bar at top */}
              {isActive && (
                <motion.div
                  layoutId="service-active-bar"
                  className="absolute inset-x-0 top-0 h-[2px] bg-emerald"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 400, damping: 30 }
                  }
                />
              )}
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg transition",
                    isActive
                      ? "bg-emerald text-on-emerald"
                      : "bg-subtle text-muted group-hover:bg-emerald/10 group-hover:text-emerald",
                  )}
                >
                  {service.icon}
                </span>
                <span className="font-mono text-xs text-muted opacity-60">
                  {service.index}
                </span>
              </div>
              <div>
                <p
                  className={cn(
                    "text-sm font-semibold transition",
                    isActive ? "text-ink" : "text-muted group-hover:text-ink",
                  )}
                >
                  {service.label}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detail panel */}
      <div className="overflow-hidden rounded-2xl border border-line bg-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12"
          >
            {/* Left — title + description */}
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald text-on-emerald">
                  {current.icon}
                </span>
                <span className="font-mono text-xs text-muted">
                  {current.index} / 03
                </span>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                {current.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                {current.description}
              </p>
            </div>

            {/* Right — capabilities list */}
            <div className="lg:col-span-5">
              <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-emerald">
                Capabilities
              </p>
              <ul className="space-y-2">
                {current.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-center gap-2.5 text-sm text-muted"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald"
                      aria-hidden="true"
                    />
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
