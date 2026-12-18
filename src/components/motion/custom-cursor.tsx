"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";

const POINTER_FINE_QUERY = "(hover: hover) and (pointer: fine)";

function subscribePointerFine(callback: () => void): () => void {
  const mq = window.matchMedia(POINTER_FINE_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPointerFineSnapshot(): boolean {
  return window.matchMedia(POINTER_FINE_QUERY).matches;
}

/**
 * Emerald spring-lag cursor dot.
 * - Only activates on fine-pointer (desktop) devices.
 * - Respects prefers-reduced-motion.
 * - Hides the native cursor via CSS while this is active.
 * - Expands + fills emerald when hovering interactive elements.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const pointerFine = useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    () => false
  );
  const enabled = pointerFine && !prefersReducedMotion;
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);

  const springConfig = { stiffness: 350, damping: 28, mass: 0.6 };
  const x = useSpring(mx, springConfig);
  const y = useSpring(my, springConfig);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      setVisible((prev) => (prev ? prev : true));
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        'a, button, [role="button"], [role="tab"], input, textarea, select, label'
      );
      setHovered(!!interactive);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled, mx, my]);

  if (!enabled) return null;

  return (
    <>
      {/* Hide native cursor globally while custom cursor is active */}
      <style>{`* { cursor: none !important; }`}</style>

      {/* Outer ring — slower, larger */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full border border-emerald/50"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hovered ? 36 : 24,
          height: hovered ? 36 : 24,
          opacity: visible ? 1 : 0,
          backgroundColor: hovered
            ? "rgba(16, 185, 129, 0.12)"
            : "transparent",
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />

      {/* Inner dot — faster, tight */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-emerald"
        style={{
          x: mx,
          y: my,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hovered ? 6 : 5,
          height: hovered ? 6 : 5,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.1 }}
      />
    </>
  );
}
