"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const SESSION_KEY = "ab_home_intro_seen_v1";

type CurtainPhase = "idle" | "focus" | "lift" | "done";

/**
 * Editorial opening curtain tailored for the homepage (`/`), inspired by
 * smooth focus-sharpen, hairline sweep, and upward reveal transitions.
 *
 * - Runs once per browser session on `/` only
 * - Matches active warm-paper / obsidian surface tokens (never flashes black)
 * - Skips immediately when prefers-reduced-motion is enabled
 */
export function IntroCurtain() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<CurtainPhase>("idle");

  useEffect(() => {
    if (pathname !== "/" || prefersReducedMotion) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }

    const startRaf = window.requestAnimationFrame(() => {
      setPhase("focus");
    });

    const liftTimer = window.setTimeout(() => {
      setPhase("lift");
    }, 860);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1580);

    return () => {
      window.cancelAnimationFrame(startRaf);
      window.clearTimeout(liftTimer);
      window.clearTimeout(doneTimer);
    };
  }, [pathname, prefersReducedMotion]);

  if (phase === "idle" || phase === "done") return null;

  const isLifting = phase === "lift";

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: "0%" }}
      animate={isLifting ? { y: "-100%" } : { y: "0%" }}
      transition={{
        duration: 0.68,
        ease: [0.76, 0, 0.24, 1],
      }}
      className="pointer-events-none fixed inset-0 z-[110] grid place-items-center overflow-hidden bg-band text-ink"
    >
      <div className="flex w-full max-w-md flex-col items-center px-6 text-center">
        {/* Wordmark focus-in then lift */}
        <motion.div
          initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
          animate={
            isLifting
              ? { opacity: 0, y: -10, filter: "blur(2px)" }
              : { opacity: 1, y: 0, filter: "blur(0px)" }
          }
          transition={{
            duration: isLifting ? 0.22 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="space-y-2"
        >
          <p className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            Ashenafi{" "}
            <span className="italic text-emerald">Bizuwork</span>
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
            Systems, made reliable
          </p>
        </motion.div>

        {/* Center-out hairline draw */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={
            isLifting
              ? { scaleX: 1, opacity: 0.35 }
              : { scaleX: 1, opacity: 1 }
          }
          transition={{
            duration: 0.56,
            delay: isLifting ? 0 : 0.14,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-6 h-px w-full max-w-[260px] origin-center bg-gradient-to-r from-transparent via-emerald to-transparent"
        />
      </div>
    </motion.div>
  );
}
