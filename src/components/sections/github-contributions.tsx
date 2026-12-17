"use client";

import { useEffect, useMemo, useState } from "react";

const LEVEL_COLORS = [
  "bg-subtle border border-line",
  "bg-emerald/25 border border-emerald/30",
  "bg-emerald/50 border border-emerald/50",
  "bg-emerald/75 border border-emerald/75",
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

// GitHub contributionCalendar weeks always run Sunday (0) .. Saturday (6)
const DAYS = ["", "Mon", "", "Wed", "", "Fri", ""];
const WEEK_STEP_PX = 11; // 9px cell width + 2px (gap-0.5)

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  weekday?: number;
};

type MonthLabel = { label: string; weekIndex: number };

function buildMonthLabelsFromWeeks(weeks: ContributionDay[][]): MonthLabel[] {
  const raw: { month: number; weekIndex: number }[] = [];
  let lastMonth = -1;

  weeks.forEach((week, wIdx) => {
    const firstValidDay = week.find((d) => d.date && d.date.length >= 7);
    if (!firstValidDay) return;
    const monthIdx = Number(firstValidDay.date.slice(5, 7)) - 1;
    if (Number.isNaN(monthIdx) || monthIdx < 0 || monthIdx > 11) return;
    if (monthIdx !== lastMonth) {
      raw.push({ month: monthIdx, weekIndex: wIdx });
      lastMonth = monthIdx;
    }
  });

  // Skip label 0 if month 1 starts within 2 columns so text labels never overlap
  return raw
    .filter((entry, idx) => {
      if (idx === 0 && raw.length > 1 && raw[1].weekIndex - entry.weekIndex < 3) {
        return false;
      }
      return true;
    })
    .map((entry) => ({
      label: MONTHS[entry.month],
      weekIndex: entry.weekIndex,
    }));
}

function generateSkeletonGrid(): ContributionDay[][] {
  const weeks: ContributionDay[][] = [];
  for (let w = 0; w < 53; w++) {
    const week: ContributionDay[] = [];
    for (let d = 0; d < 7; d++) {
      week.push({ date: "", count: 0, level: 0, weekday: d });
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
  const [tooltip, setTooltip] = useState<{
    text: string;
    x: number;
    y: number;
  } | null>(null);

  const monthLabels = useMemo(() => buildMonthLabelsFromWeeks(weeks), [weeks]);
  const gridWidth = Math.max(weeks.length * WEEK_STEP_PX - 2, 0);

  return (
    <div className="space-y-2">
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

      <div className="relative">
        {/* Tooltip outside overflow-x-auto so right/left edge dates never clip */}
        {tooltip && (
          <div
            className="pointer-events-none absolute z-20 -translate-x-1/2 whitespace-nowrap rounded-lg border border-line bg-card px-2.5 py-1.5 font-mono text-xs text-ink shadow-lg"
            style={{ left: tooltip.x, top: Math.max(0, tooltip.y - 36) }}
          >
            {tooltip.text}
          </div>
        )}

        <div className="overflow-x-auto pb-1">
          <div className="inline-block min-w-full">
            {/* Month labels positioned strictly by real week column index */}
            <div
              className="relative mb-1.5 ml-7 h-3.5"
              style={{ width: gridWidth }}
            >
              {monthLabels.map(({ label, weekIndex }) => (
                <span
                  key={`${label}-${weekIndex}`}
                  className="absolute top-0 font-mono text-[9px] leading-none text-muted"
                  style={{ left: weekIndex * WEEK_STEP_PX }}
                >
                  {label}
                </span>
              ))}
            </div>

            <div className="flex gap-0.5">
              {/* Day labels (Sunday=0 .. Saturday=6) */}
              <div className="flex w-[26px] shrink-0 flex-col gap-0.5 pr-1">
                {DAYS.map((day, i) => (
                  <div
                    key={i}
                    className="h-[9px] font-mono text-[8px] leading-[9px] text-muted"
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Week columns */}
              {weeks.map((week, wIdx) => {
                const firstDay = week[0];
                const leadingSpacers =
                  wIdx === 0 && firstDay?.date
                    ? typeof firstDay.weekday === "number"
                      ? firstDay.weekday
                      : new Date(`${firstDay.date}T00:00:00Z`).getUTCDay()
                    : 0;

                return (
                  <div key={wIdx} className="flex shrink-0 flex-col gap-0.5">
                    {Array.from({ length: leadingSpacers }).map((_, sIdx) => (
                      <div
                        key={`spacer-${sIdx}`}
                        aria-hidden="true"
                        className="h-[9px] w-[9px]"
                      />
                    ))}
                    {week.map((day, dIdx) => (
                      <div
                        key={day.date || `${wIdx}-${dIdx}`}
                        title={
                          day.date
                            ? `${day.count} contribution${day.count !== 1 ? "s" : ""} on ${day.date}`
                            : undefined
                        }
                        className={`h-[9px] w-[9px] cursor-default rounded-[2px] transition-transform duration-150 ${
                          loading
                            ? "animate-pulse bg-subtle"
                            : `${LEVEL_COLORS[day.level]} hover:scale-125 hover:ring-1 hover:ring-emerald`
                        }`}
                        onMouseEnter={(e) => {
                          if (!day.date) return;
                          const rect = e.currentTarget.getBoundingClientRect();
                          const outerRect = e.currentTarget
                            .closest(".overflow-x-auto")
                            ?.parentElement?.getBoundingClientRect();
                          const rawX =
                            rect.left -
                            (outerRect?.left ?? 0) +
                            rect.width / 2;
                          const outerWidth = outerRect?.width ?? 300;
                          const clampPad = Math.min(118, outerWidth / 2);
                          setTooltip({
                            text: `${day.count} contribution${day.count !== 1 ? "s" : ""} · ${day.date}`,
                            x: Math.min(
                              Math.max(rawX, clampPad),
                              Math.max(outerWidth - clampPad, clampPad)
                            ),
                            y: rect.top - (outerRect?.top ?? 0),
                          });
                        }}
                        onMouseLeave={() => setTooltip(null)}
                      />
                    ))}
                  </div>
                );
              })}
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
    </div>
  );
}

export function GitHubContributions({ username }: { username: string }) {
  const [weeks, setWeeks] = useState<ContributionDay[][]>(SKELETON_GRID);
  const [total, setTotal] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/github-contributions?username=${encodeURIComponent(username)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: { weeks: ContributionDay[][]; total: number }) => {
        if (cancelled || !data?.weeks?.length) return;
        setWeeks(data.weeks);
        setTotal(data.total);
      })
      .catch(() => {
        // Keep empty-looking skeleton grid if token/API unavailable
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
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
