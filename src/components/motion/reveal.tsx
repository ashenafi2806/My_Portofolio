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
 * Once-per-element scroll reveal with IntersectionObserver + scroll-past safety
 * so tall mobile sections or anchor jumps never stay trapped at opacity 0.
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
    // Already in or above viewport on initial mount: keep visible immediately
    if (rect.top <= window.innerHeight - 16) {
      return;
    }

    // Arm below-the-fold reveal once hydrated
    const raf = window.requestAnimationFrame(() => {
      setVisible(false);
      setArmed(true);
    });

    const revealIfEntered = () => {
      const r = el.getBoundingClientRect();
      if (r.top <= window.innerHeight - 12) {
        setVisible(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -12px 0px" }
    );
    observer.observe(el);
    window.addEventListener("scroll", revealIfEntered, { passive: true });

    return () => {
      window.cancelAnimationFrame(raf);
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

export function HeroEntrance({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={prefersReducedMotion ? false : "hidden"}
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroEntranceItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: prefersReducedMotion ? 0 : 0.42,
            ease: [0.22, 1, 0.36, 1],
          },
        },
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
