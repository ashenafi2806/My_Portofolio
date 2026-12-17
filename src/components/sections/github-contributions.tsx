"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const LEVEL_COLORS = [
  "bg-subtle border border-line",
  "bg-emerald/20 border border-emerald/20",
  "bg-emerald/40 border border-emerald/40",
  "bg-emerald/70 border border-emerald/70",
  "bg-emerald border border-emerald",
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const DAYS = ["Mon", "", "Wed", "", "Fri", "", ""];

/** Deterministic seeded fallback — no Math.random(), safe at module level */
function seededRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

function generateFallbackGrid(): number[][] {
  const weeks: number[][] = [];
  let dayCount = 0;
  for (let w = 0; w < 52; w++) {
    const week: number[] = [];
    for (let d = 0; d < 7; d++) {
      dayCount++;
      const base = seededRandom(dayCount * 7 + d);
      const streak = Math.sin(dayCount / 8) * 0.3 + 0.3;
      const val = base * streak;
      if (val < 0.25) week.push(0);
      else if (val < 0.42) week.push(1);
      else if (val < 0.58) week.push(2);
      else if (val < 0.75) week.push(3);
      else week.push(4);
    }
    weeks.push(week);
  }
  return weeks;
}

// Fully deterministic — safe at module level (no Date, no Math.random)
const FALLBACK_GRID = generateFallbackGrid();

type MonthLabel = { label: string; weekIndex: number };

function buildMonthLabels(now: Date): MonthLabel[] {
  const labels: MonthLabel[] = [];
  let lastMonth = -1;
  for (let w = 0; w < 52; w++) {
    const d = new Date(now.getTime());
    d.setDate(d.getDate() - (51 - w) * 7);
    const m = d.getMonth();
    if (m !== lastMonth) {
      labels.push({ label: MONTHS[m], weekIndex: w });
      lastMonth = m;
    }
  }
  return labels;
}

function ContributionGrid({
  grid,
  total,
}: {
  grid: number[][];
  total?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const prefersReducedMotion = useReducedMotion();

  // useEffect is the only place new Date() is allowed by Next.js 16 prerender guard
  const [monthLabels, setMonthLabels] = useState<MonthLabel[]>([]);
  useEffect(() => {
    setMonthLabels(buildMonthLabels(new Date()));
  }, []);

  return (
    <div ref={ref} className="space-y-2">
      {total !== undefined && (
        <p className="font-mono text-xs text-muted">
          <span className="font-bold text-emerald">
            {total.toLocaleString()}
          </span>{" "}
          contributions in the last year
        </p>
      )}
      <div className="overflow-x-auto">
        <div className="min-w-[520px]">
          {/* Month labels — empty on SSR, filled after hydration */}
          <div className="mb-1 ml-6 flex">
            {monthLabels.map(({ label, weekIndex }, i) => {
              const prevWeek = i === 0 ? 0 : monthLabels[i - 1].weekIndex;
              const offset = i === 0 ? 0 : (weekIndex - prevWeek) * 11;
              return (
                <div
                  key={`${label}-${weekIndex}`}
                  className="font-mono text-[9px] text-muted"
                  style={{ marginLeft: offset }}
                >
                  {label}
                </div>
              );
            })}
          </div>

          <div className="flex gap-0.5">
            {/* Day labels */}
            <div className="flex flex-col gap-0.5 pr-1">
              {DAYS.map((day, i) => (
                <div
                  key={i}
                  className="h-[9px] font-mono text-[8px] leading-none text-muted"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Contribution cells */}
            {grid.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-0.5">
                {week.map((level, dIdx) => (
                  <motion.div
                    key={dIdx}
                    title={`Activity level ${level}`}
                    className={`h-[9px] w-[9px] rounded-[2px] ${LEVEL_COLORS[level]}`}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, scale: 0.5 }
                    }
                    animate={
                      inView || prefersReducedMotion
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.5 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.3,
                      delay: prefersReducedMotion
                        ? 0
                        : (wIdx * 7 + dIdx) * 0.002,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-2 flex items-center justify-end gap-1.5">
            <span className="font-mono text-[9px] text-muted">Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={`h-[9px] w-[9px] rounded-[2px] ${LEVEL_COLORS[level]}`}
              />
            ))}
            <span className="font-mono text-[9px] text-muted">More</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GitHubContributions({ username }: { username: string }) {
  const [grid, setGrid] = useState<number[][]>(FALLBACK_GRID);
  const [total, setTotal] = useState<number | undefined>(undefined);
  const [isReal, setIsReal] = useState(false);

  useEffect(() => {
    fetch(`/api/github-contributions?username=${username}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.weeks) return;
        // Convert ContributionDay[][] → number[][] for the grid
        const numGrid: number[][] = data.weeks.map(
          (week: { level: number }[]) => week.map((d) => d.level),
        );
        setGrid(numGrid);
        setTotal(data.total);
        setIsReal(true);
      })
      .catch(() => {
        // silently keep fallback grid
      });
  }, [username]);

  return (
    <div className="card-surface space-y-3 rounded-2xl border border-line bg-card p-6">
      <div className="flex items-center justify-between gap-2">
        <div className="space-y-0.5">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
            GitHub Activity
          </p>
          <p className="text-sm font-semibold text-ink">
            Contribution History
            {!isReal && (
              <span className="ml-2 font-mono text-xs font-normal text-muted">
                (loading…)
              </span>
            )}
          </p>
        </div>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-line bg-subtle px-3 py-1.5 font-mono text-xs text-muted transition hover:border-emerald hover:text-ink"
        >
          <svg
            className="h-3.5 w-3.5"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              clipRule="evenodd"
            />
          </svg>
          @{username}
        </a>
      </div>
      <ContributionGrid grid={grid} total={total} />
    </div>
  );
}
