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

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type MonthLabel = { label: string; weekIndex: number };

function buildMonthLabels(now: Date, weekCount: number): MonthLabel[] {
  const labels: MonthLabel[] = [];
  let lastMonth = -1;
  for (let w = 0; w < weekCount; w++) {
    const d = new Date(now.getTime());
    d.setDate(d.getDate() - (weekCount - 1 - w) * 7);
    const m = d.getMonth();
    if (m !== lastMonth) {
      labels.push({ label: MONTHS[m], weekIndex: w });
      lastMonth = m;
    }
  }
  return labels;
}

/** Deterministic seeded fallback — no Math.random, safe at module level */
function seededRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

function generateSkeletonGrid(): ContributionDay[][] {
  const weeks: ContributionDay[][] = [];
  for (let w = 0; w < 53; w++) {
    const week: ContributionDay[] = [];
    for (let d = 0; d < 7; d++) {
      week.push({ date: "", count: 0, level: 0 });
    }
    weeks.push(week);
  }
  return weeks;
}

const SKELETON_GRID = generateSkeletonGrid();

function ContributionGrid({
  weeks,
  total,
  loading,
}: {
  weeks: ContributionDay[][];
  total?: number;
  loading: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const prefersReducedMotion = useReducedMotion();
  const [monthLabels, setMonthLabels] = useState<MonthLabel[]>([]);
  const [tooltip, setTooltip] = useState<{
    text: string;
    x: number;
    y: number;
  } | null>(null);

  // useEffect is the only place new Date() is allowed by Next.js 16 prerender guard
  useEffect(() => {
    setMonthLabels(buildMonthLabels(new Date(), weeks.length));
  }, [weeks.length]);

  return (
    <div ref={ref} className="space-y-2">
      {/* Contribution count */}
      <p className="font-mono text-xs text-muted">
        {loading ? (
          <span className="inline-block h-3 w-40 animate-pulse rounded bg-subtle" />
        ) : (
          <>
            <span className="font-bold text-emerald">
              {total?.toLocaleString() ?? "—"}
            </span>{" "}
            contributions in the last year
          </>
        )}
      </p>

      <div className="relative overflow-x-auto">
        {/* Tooltip */}
        {tooltip && (
          <div
            className="pointer-events-none absolute z-10 rounded-lg border border-line bg-card px-2.5 py-1.5 font-mono text-xs text-ink shadow-lg"
            style={{ left: tooltip.x, top: tooltip.y - 36 }}
          >
            {tooltip.text}
          </div>
        )}

        <div className="min-w-[520px]">
          {/* Month labels */}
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

            {/* Cells */}
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-0.5">
                {week.map((day, dIdx) => (
                  <motion.div
                    key={dIdx}
                    title={
                      day.date
                        ? `${day.count} contribution${day.count !== 1 ? "s" : ""} on ${day.date}`
                        : undefined
                    }
                    className={`h-[9px] w-[9px] cursor-default rounded-[2px] transition-opacity ${
                      loading
                        ? "animate-pulse bg-subtle"
                        : LEVEL_COLORS[day.level]
                    }`}
                    initial={
                      prefersReducedMotion || loading
                        ? false
                        : { opacity: 0, scale: 0.5 }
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
                    onMouseEnter={(e) => {
                      if (!day.date) return;
                      const rect = (
                        e.target as HTMLElement
                      ).getBoundingClientRect();
                      const parentRect = (
                        e.currentTarget.closest(
                          ".overflow-x-auto",
                        ) as HTMLElement
                      )?.getBoundingClientRect();
                      setTooltip({
                        text: `${day.count} contribution${day.count !== 1 ? "s" : ""} · ${day.date}`,
                        x: rect.left - (parentRect?.left ?? 0) + rect.width / 2,
                        y: rect.top - (parentRect?.top ?? 0),
                      });
                    }}
                    onMouseLeave={() => setTooltip(null)}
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
  const [weeks, setWeeks] = useState<ContributionDay[][]>(SKELETON_GRID);
  const [total, setTotal] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/github-contributions?username=${encodeURIComponent(username)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: { weeks: ContributionDay[][]; total: number }) => {
        if (!data?.weeks?.length) return;
        setWeeks(data.weeks);
        setTotal(data.total);
      })
      .catch(() => {
        // Keep skeleton as empty-looking grid — no jarring placeholder swap
      })
      .finally(() => setLoading(false));
  }, [username]);

  return (
    <div className="card-surface space-y-3 rounded-2xl border border-line bg-card p-6">
      <div className="flex items-center justify-between gap-2">
        <div className="space-y-0.5">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
            GitHub Activity
          </p>
          <p className="text-sm font-semibold text-ink">Contribution History</p>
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
      <ContributionGrid weeks={weeks} total={total} loading={loading} />
    </div>
  );
}
