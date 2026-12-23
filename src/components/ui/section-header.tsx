import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: number;
  eyebrow?: string;
  title: string;
  accent?: string;
  subtitle?: string;
  right?: ReactNode;
  inverted?: boolean;
  className?: string;
}

/**
 * Editorial section header combining numbered monospace taxonomy
 * with tight display typography and an optional italic serif accent.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  accent,
  subtitle,
  right,
  inverted = false,
  className,
}: SectionHeaderProps) {
  const counter = String(index).padStart(2, "0");

  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-6 lg:flex-row lg:items-end",
        className
      )}
    >
      <div className="max-w-3xl space-y-3">
        <div
          className={cn(
            "flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em]",
            inverted ? "text-emerald" : "text-emerald"
          )}
        >
          <span className="tabular-nums">{counter}</span>
          {eyebrow && (
            <>
              <span aria-hidden="true">/</span>
              <span>{eyebrow}</span>
            </>
          )}
        </div>

        <h2
          className={cn(
            "font-display text-3xl font-bold tracking-[-0.035em] leading-[1.12] sm:text-5xl lg:text-6xl",
            inverted ? "text-on-anchor" : "text-ink"
          )}
        >
          {title}
          {accent && (
            <>
              {" "}
              <span
                className={cn(
                  "font-serif font-normal italic tracking-[-0.01em]",
                  inverted ? "text-emerald" : "text-muted"
                )}
              >
                {accent}
              </span>
            </>
          )}
        </h2>

        {subtitle && (
          <p
            className={cn(
              "max-w-2xl text-sm leading-relaxed sm:text-base",
              inverted ? "text-muted-anchor" : "text-muted"
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}
