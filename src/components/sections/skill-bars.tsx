"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

// Proficiency levels for known technologies (0-100)
const SKILL_LEVELS: Record<string, number> = {
  TypeScript: 92,
  JavaScript: 90,
  Dart: 80,
  Python: 72,
  Java: 65,
  "C++": 60,
  "C#": 55,
  "Next.js": 90,
  React: 88,
  Flutter: 82,
  "Redux Toolkit": 80,
  "Tailwind CSS": 90,
  "Node.js": 88,
  NestJS: 85,
  "Express.js": 85,
  Prisma: 80,
  "Socket.IO": 78,
  "JWT / RBAC": 82,
  PostgreSQL: 72,
  MySQL: 80,
  Redis: 75,
  "Cloud Firestore": 78,
  Docker: 65,
  Git: 88,
  Figma: 60,
};

// SVG icon paths for each group
const GROUP_ICONS: Record<string, React.ReactNode> = {
  Languages: (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
      />
    </svg>
  ),
  "Frontend & Mobile": (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3"
      />
    </svg>
  ),
  "Backend & APIs": (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z"
      />
    </svg>
  ),
  "Databases & Tools": (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 5.625c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"
      />
    </svg>
  ),
};

interface SkillBarProps {
  name: string;
  level: number;
  delay: number;
}

function SkillBar({ name, level, delay }: SkillBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-medium text-ink">{name}</span>
        <span className="font-mono text-xs tabular-nums text-muted">
          {level}%
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-subtle">
        <motion.div
          className="h-full rounded-full bg-emerald"
          initial={{ width: 0 }}
          animate={
            prefersReducedMotion || inView
              ? { width: `${level}%` }
              : { width: 0 }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }
          }
        />
      </div>
    </div>
  );
}

interface SkillBarsGroupProps {
  group: string;
  items: string[];
  className?: string;
}

export function SkillBarsGroup({
  group,
  items,
  className,
}: SkillBarsGroupProps) {
  const icon = GROUP_ICONS[group];
  return (
    <div
      className={cn(
        "card-surface h-full rounded-2xl border border-line bg-card p-6 transition hover:border-emerald/40",
        className,
      )}
    >
      {/* Group header with icon */}
      <div className="mb-5 flex items-center gap-2.5 border-b border-line pb-4">
        {icon && (
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-tint text-emerald">
            {icon}
          </span>
        )}
        <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
          {group}
        </h3>
        <span className="ml-auto font-mono text-xs text-muted">
          {items.length} skills
        </span>
      </div>
      <div className="space-y-3">
        {items.map((item, idx) => (
          <SkillBar
            key={item}
            name={item}
            level={SKILL_LEVELS[item] ?? 70}
            delay={idx * 0.07}
          />
        ))}
      </div>
    </div>
  );
}
