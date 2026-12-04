import { ArrowRight } from "lucide-react";

interface ArchitectureFlowProps {
  steps: string[];
  note?: string | null;
  compact?: boolean;
}

export function ArchitectureFlow({
  steps,
  note,
  compact = false,
}: ArchitectureFlowProps) {
  if (!steps.length) return null;

  return (
    <div
      className={
        compact
          ? "flex flex-col justify-between gap-3 rounded-xl border border-line bg-subtle p-4"
          : "space-y-3 rounded-xl border border-line bg-subtle p-5"
      }
    >
      <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-2">
            <span className="rounded-lg border border-line bg-card px-3 py-2 text-ink">
              {step}
            </span>
            {index < steps.length - 1 && (
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 text-emerald"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
      {note && (
        <p className="text-center font-mono text-xs text-muted">{note}</p>
      )}
    </div>
  );
}
