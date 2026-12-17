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
        <span className="font-mono text-xs text-muted">{level}%</span>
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
              : {
                  duration: 0.9,
                  delay,
                  ease: [0.22, 1, 0.36, 1],
                }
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

export function SkillBarsGroup({ group, items, className }: SkillBarsGroupProps) {
  return (
    <div className={cn("card-surface rounded-2xl border border-line bg-card p-6", className)}>
      <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-emerald">
        {group}
      </h3>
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
