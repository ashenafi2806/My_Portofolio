import { NextResponse } from "next/server";

const GITHUB_GRAPHQL = "https://api.github.com/graphql";

// Use explicit from/to so we get a rolling 52-week window ending today,
// not just the current calendar year (which would miss late-2025 commits).
const QUERY = `
  query($username: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $username) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              contributionLevel
              date
            }
          }
        }
      }
    }
  }
`;

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type ContributionsResponse = {
  weeks: ContributionDay[][];
  total: number;
};

function levelFromString(s: string): 0 | 1 | 2 | 3 | 4 {
  switch (s) {
    case "NONE": return 0;
    case "FIRST_QUARTILE": return 1;
    case "SECOND_QUARTILE": return 2;
    case "THIRD_QUARTILE": return 3;
    case "FOURTH_QUARTILE": return 4;
    default: return 0;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username") ?? "ashenafi2806";

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: "GITHUB_TOKEN not configured" },
      { status: 500 }
    );
  }

  // Rolling window: from exactly 1 year ago (start of that day) to end of today
  // This ensures today's commits are always included regardless of timezone.
  const now = new Date();
  const to = new Date(now);
  to.setHours(23, 59, 59, 999); // end of today

  const from = new Date(now);
  from.setFullYear(from.getFullYear() - 1);
  from.setHours(0, 0, 0, 0); // start of same day last year

  try {
    const res = await fetch(GITHUB_GRAPHQL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: QUERY,
        variables: {
          username,
          from: from.toISOString(),
          to: to.toISOString(),
        },
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("GitHub API error:", res.status, text);
      return NextResponse.json(
        { error: `GitHub API error: ${res.status}` },
        { status: 502 }
      );
    }

    const json = await res.json();

    if (json.errors) {
      console.error("GitHub GraphQL errors:", JSON.stringify(json.errors));
      return NextResponse.json(
        { error: json.errors[0]?.message ?? "GraphQL error" },
        { status: 502 }
      );
    }

    const calendar =
      json?.data?.user?.contributionsCollection?.contributionCalendar;

    if (!calendar) {
      return NextResponse.json(
        { error: "No contribution data returned" },
        { status: 502 }
      );
    }

    const weeks: ContributionDay[][] = calendar.weeks.map(
      (week: {
        contributionDays: {
          contributionCount: number;
          contributionLevel: string;
          date: string;
        }[];
      }) =>
        week.contributionDays.map((day) => ({
          date: day.date,
          count: day.contributionCount,
          level: levelFromString(day.contributionLevel),
        }))
    );

    return NextResponse.json(
      { weeks, total: calendar.totalContributions } satisfies ContributionsResponse,
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch (err) {
    console.error("GitHub contributions fetch failed:", err);
    return NextResponse.json({ error: "Fetch failed" }, { status: 500 });
  }
}
