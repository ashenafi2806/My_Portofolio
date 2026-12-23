"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const SESSION_KEY = "ab_intro_seen";

/**
 * Full-screen curtain reveal on first visit per session.
 *
 * Shows centered name + monospace label for ~600ms, then
 * the top half slides up and bottom half slides down, exposing
 * the page beneath. Runs once — stored in sessionStorage so
 * navigating between pages doesn't re-trigger it.
 *
 * Skips entirely on prefers-reduced-motion.
 */
export function IntroCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const [show, setShow] = useState(false);
  const [split, setSplit] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Skip on reduced motion
    if (prefersReducedMotion) return;

    // Only show once per browser session
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }

    setShow(true);

    // Hold the curtain for 700ms then trigger split
    const splitTimer = setTimeout(() => setSplit(true), 700);
    // Remove from DOM after split animation finishes (600ms)
    const doneTimer = setTimeout(() => setDone(true), 1400);

    return () => {
      clearTimeout(splitTimer);
      clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion]);

  if (!show || done) return null;

  const easeOut = [0.22, 1, 0.36, 1] as const;

  return (
    <AnimatePresence>
      {!done && (
        <div
          className="fixed inset-0 z-[200] pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Top curtain half */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-[#09090b]"
            animate={split ? { y: "-100%" } : { y: 0 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.05 }}
          />

          {/* Bottom curtain half */}
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#09090b]"
            animate={split ? { y: "100%" } : { y: 0 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.05 }}
          />

          {/* Center content — fades out before split */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-3"
            animate={split ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            {/* Monogram */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: easeOut }}
              className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-emerald/40 bg-emerald/10 font-mono text-xl font-bold text-emerald"
            >
              AB
            </motion.div>

            {/* Name */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: easeOut, delay: 0.15 }}
              className="font-sans text-base font-semibold tracking-tight text-white"
            >
              Ashenafi Bizuwork
            </motion.p>

            {/* Monospace label */}
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: easeOut, delay: 0.25 }}
              className="font-mono text-xs text-emerald/70"
            >
              Full-Stack &amp; Mobile Engineer
            </motion.p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
