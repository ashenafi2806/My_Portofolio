"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  useEffect,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  lift?: boolean;
}

/**
 * Interactive card with 3D pointer tilt and spotlight glow on fine-pointer
 * desktop devices only; renders calmly on touch devices & reduced motion.
 */
export function SpotlightCard({
  children,
  className,
  lift = true,
}: SpotlightCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [pointerEnabled, setPointerEnabled] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setPointerEnabled(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [prefersReducedMotion]);

  const interactive = pointerEnabled && !prefersReducedMotion;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);

    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);

    // Max ±3.5 degrees tilt around card center
    rawRotateY.set((px - 0.5) * 7);
    rawRotateX.set((0.5 - py) * 7);
  }

  function handleMouseLeave() {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={lift && interactive ? { y: -3 } : undefined}
      style={
        interactive
          ? { transformPerspective: 950, rotateX, rotateY }
          : undefined
      }
      transition={{ type: "spring", stiffness: 360, damping: 28 }}
      className={cn(
        interactive ? "spotlight-surface" : "",
        "card-surface rounded-2xl border border-line bg-card transition-colors hover:border-emerald/70",
        className
      )}
    >
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
