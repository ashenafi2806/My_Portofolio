"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const PHRASES = [
  "ERP platforms",
  "real-time backends",
  "Flutter mobile apps",
  "scalable web apps",
];

/**
 * Cycles through role phrases with a typewriter character-by-character animation.
 * Falls back to the first phrase with no motion on reduced-motion preference.
 */
export function TypewriterHeadline({ prefix }: { prefix: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const target = PHRASES[phraseIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < target.length) {
      // Typing
      timeout = setTimeout(() => {
        setDisplayed(target.slice(0, displayed.length + 1));
      }, 55);
    } else if (!isDeleting && displayed.length === target.length) {
      // Pause at full phrase
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayed.length > 0) {
      // Deleting
      timeout = setTimeout(() => {
        setDisplayed(displayed.slice(0, -1));
      }, 30);
    } else if (isDeleting && displayed.length === 0) {
      // Brief pause, then move to next phrase inside callback to satisfy React 19 lint rules
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((i) => (i + 1) % PHRASES.length);
      }, 220);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, phraseIndex, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <span>
        {prefix}{" "}
        <span className="text-emerald">{PHRASES[0]}</span>
        {"."}
      </span>
    );
  }

  return (
    <span>
      {prefix}{" "}
      <span className="relative inline-block">
        <span className="text-emerald">{displayed}</span>
        {/* blinking cursor */}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.55, repeat: Infinity, repeatType: "reverse" }}
          className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] rounded-sm bg-emerald align-middle"
          aria-hidden="true"
        />
      </span>
      {"."}
    </span>
  );
}
