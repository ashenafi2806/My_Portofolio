import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: number;       // 01, 02, 03 …
  title: string;
  subtitle?: string;
  right?: ReactNode;   // optional right-aligned content (e.g. "View all" link)
  className?: string;
}

/**
 * Editorial section header with monospace counter — inspired by Adonia's
 * numbered section wayfinding. Keeps the existing emerald accent bar.
 *
 *   01 /  Featured Case Studies
 *         Selected enterprise ERP …
 */
export function SectionHeader({
  index,
  title,
  subtitle,
  right,
  className,
}: SectionHeaderProps) {
  const counter = String(index).padStart(2, "0");

  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <div className="space-y-1.5">
        {/* Counter + title row */}
        <div className="flex items-baseline gap-3">
          <span
            className="shrink-0 font-mono text-xs font-bold tabular-nums text-emerald opacity-70 sm:text-sm"
            aria-hidden="true"
          >
            {counter}&nbsp;/
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="pl-[calc(theme(fontSize.sm)+0.75rem+1ch)] text-sm text-muted sm:pl-[calc(theme(fontSize.sm)+1rem+1.5ch)]">
            {subtitle}
          </p>
        )}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}
