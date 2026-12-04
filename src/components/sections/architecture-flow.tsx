"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ArchitectureFlowProps {
  steps: string[];
  note?: string | null;
  compact?: boolean;
}

export function ArchitectureFlow({
  steps,
  note,
  compact = false,
}: ArchitectureFlowProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (!steps.length) return null;

  return (
    <div
      className={
        compact
          ? "flex flex-col justify-between gap-3 rounded-xl border border-line bg-subtle p-4"
          : "space-y-3 rounded-xl border border-line bg-subtle p-5"
      }
    >
      <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
        {steps.map((step, index) => {
          const highlighted = activeIndex === index;
          return (
            <div key={step} className="flex items-center gap-2">
              <motion.span
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                whileHover={{ scale: 1.03, y: -1 }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className={cn(
                  "rounded-lg border px-3 py-2 transition",
                  highlighted
                    ? "border-emerald bg-emerald-tint text-ink shadow-xs"
                    : "border-line bg-card text-ink"
                )}
              >
                {step}
              </motion.span>
              {index < steps.length - 1 && (
                <motion.span
                  animate={{ x: [0, 3, 0], opacity: [0.55, 1, 0.55] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    delay: index * 0.35,
                    ease: "easeInOut",
                  }}
                  className="inline-flex shrink-0 text-emerald"
                >
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.span>
              )}
            </div>
          );
        })}
      </div>
      {note && (
        <p className="text-center font-mono text-xs text-muted">{note}</p>
      )}
    </div>
  );
}
