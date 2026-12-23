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
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium",
        variant === "stack" && "border border-line bg-subtle text-muted",
        variant === "subtle" && "border border-line bg-card text-muted",
        variant === "status" &&
          "border border-emerald/35 bg-emerald-tint text-emerald",
        className
      )}
    >
      {children}
    </span>
  );
}
