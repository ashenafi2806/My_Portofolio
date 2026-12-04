"use client";

import { motion } from "motion/react";
import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  lift?: boolean;
}

export function SpotlightCard({
  children,
  className,
  lift = true,
}: SpotlightCardProps) {
  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={lift ? { y: -3 } : undefined}
      transition={{ type: "spring", stiffness: 360, damping: 28 }}
      className={cn(
        "spotlight-surface rounded-2xl border border-line bg-card transition-colors hover:border-emerald/70",
        className
      )}
    >
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
