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
        "inline-flex items-center gap-2 font-mono text-xs font-medium",
        variant === "stack" &&
          "rounded-md border border-line bg-subtle px-2.5 py-1 text-muted",
        variant === "subtle" &&
          "rounded-md border border-line bg-card px-2.5 py-1 text-muted",
        variant === "status" &&
          "rounded-full border border-emerald/50 bg-emerald-tint px-3 py-1 text-emerald",
        className
      )}
    >
      {children}
    </span>
  );
}
