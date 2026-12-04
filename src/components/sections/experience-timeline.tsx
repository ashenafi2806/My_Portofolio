"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useRef, useState } from "react";
import type { Experience } from "@/lib/cms/schemas";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

interface ExperienceTimelineProps {
  experiences: Experience[];
}

export function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 82%", "end 62%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative pl-6 sm:pl-7">
      {/* Static Background Track */}
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-1.5 top-2 w-0.5 rounded-full bg-line"
      />
      {/* Animated Scroll-Drawn Progress Line */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? { scaleY: 1 }
            : { scaleY: smoothProgress }
        }
        className="absolute bottom-2 left-1.5 top-2 w-0.5 origin-top rounded-full bg-emerald"
      />

      <div className="space-y-4">
        {experiences.map((exp, idx) => {
          const isFocused = hoveredIdx === idx;
          return (
            <Reveal key={`${exp.company}-${exp.period}`} delay={idx * 0.05}>
              <div
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[25px] top-6 h-3 w-3 rounded-full border-2 transition sm:-left-[29px]",
                    isFocused
                      ? "scale-110 border-emerald bg-emerald"
                      : "border-emerald bg-canvas"
                  )}
                />
                <div
                  className={cn(
                    "card-surface rounded-2xl border bg-card p-6 transition-colors",
                    isFocused ? "border-emerald/60" : "border-line"
                  )}
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-ink">
                        {exp.role} · {exp.company}
                      </h3>
                      <span className="font-mono text-xs text-muted">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted">
                      {exp.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
