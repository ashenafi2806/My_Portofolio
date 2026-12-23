"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Once-per-element scroll reveal with IntersectionObserver, scroll safety,
 * and a failsafe fallback timer so no element can stay trapped invisible.
 */
export function Reveal({
  children,
  delay = 0,
  y = 14,
  className,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 40) {
      return;
    }

    const raf = window.requestAnimationFrame(() => {
      setVisible(false);
      setArmed(true);
    });

    const markVisible = () => {
      setVisible(true);
    };

    const revealIfEntered = () => {
      const r = el.getBoundingClientRect();
      if (r.top <= window.innerHeight + 24) {
        markVisible();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          markVisible();
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -8px 0px" }
    );
    observer.observe(el);
    window.addEventListener("scroll", revealIfEntered, { passive: true });
    // Failsafe guarantee so programmatic jumps or fast renders never stay hidden
    const safety = window.setTimeout(markVisible, 1600);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(safety);
      observer.disconnect();
      window.removeEventListener("scroll", revealIfEntered);
    };
  }, [prefersReducedMotion]);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        prefersReducedMotion || !armed
          ? { opacity: 1, y: 0 }
          : visible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              duration: 0.42,
              delay,
              ease: [0.22, 1, 0.36, 1],
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Hero container that never gates initial SSR opacity on Motion variant propagation.
 */
export function HeroEntrance({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function HeroEntranceItem({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 1, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.44,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Reveal y={14} className={cn(className)}>
      {children}
    </Reveal>
  );
}
