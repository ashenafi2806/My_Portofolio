import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "stack" | "status" | "subtle";
  className?: string;
}

export function Badge({
  children,
  variant = "stack",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-md px-2.5 py-1 font-mono text-xs font-medium",
        variant === "stack" &&
          "border border-line bg-subtle text-muted",
        variant === "subtle" &&
          "border border-line bg-card text-muted",
        variant === "status" &&
          "rounded-full border border-emerald/40 bg-emerald-tint px-3 text-emerald",
        className
      )}
    >
      {children}
    </span>
  );
}
