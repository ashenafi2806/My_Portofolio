"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

/**
 * Renders the authoritative metric on SSR and for reduced-motion users.
 * Animates once on entry from a close baseline (never dropping down to 0).
 */
export function AnimatedCounter({
  to,
  suffix = "",
  prefix = "",
  duration = 0.55,
}: AnimatedCounterProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [value, setValue] = useState(to);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion || !inView || hasAnimated.current) return;
    hasAnimated.current = true;
    const startFrom = Math.max(1, to - Math.min(Math.max(to - 1, 0), 18));
    if (startFrom >= to) return;

    const controls = animate(startFrom, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        setValue(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [inView, to, duration, prefersReducedMotion]);

  return (
    <span
      ref={ref}
      aria-label={`${prefix}${to}${suffix}`}
      data-reduced-motion={prefersReducedMotion ? "true" : "false"}
      className="tabular-nums"
    >
      {prefix}
      {prefersReducedMotion ? to : value}
      {suffix}
    </span>
  );
}
