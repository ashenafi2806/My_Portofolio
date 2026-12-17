import { NextResponse } from "next/server";

const GITHUB_GRAPHQL = "https://api.github.com/graphql";

// Rolling 1-year window anchored to EAT (UTC+3) so commits pushed late in the
// evening or right after midnight UTC+3 are always included in "today".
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
              weekday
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
  weekday: number;
};

export type ContributionsResponse = {
  weeks: ContributionDay[][];
  total: number;
};

function levelFromString(s: string): 0 | 1 | 2 | 3 | 4 {
  switch (s) {
    case "NONE":
      return 0;
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = (searchParams.get("username") ?? "ashenafi2806").trim();

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: "GITHUB_TOKEN not configured" },
      { status: 500 }
    );
  }

  // Anchor to EAT (UTC+3) so Vercel (UTC) does not cut off late-night/early-morning commits.
  const eatNow = new Date(Date.now() + 3 * 60 * 60 * 1000);
  const eatTodayStr = eatNow.toISOString().slice(0, 10);
  const to = new Date(`${eatTodayStr}T23:59:59.999+03:00`);

  const fromAnchor = new Date(to);
  fromAnchor.setUTCFullYear(fromAnchor.getUTCFullYear() - 1);
  const from = new Date(`${fromAnchor.toISOString().slice(0, 10)}T00:00:00.000Z`);

  try {
    const res = await fetch(GITHUB_GRAPHQL, {
      method: "POST",
      cache: "no-store",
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
          weekday: number;
        }[];
      }) =>
        week.contributionDays.map((day) => ({
          date: day.date,
          count: day.contributionCount,
          level: levelFromString(day.contributionLevel),
          weekday: day.weekday,
        }))
    );

    return NextResponse.json(
      { weeks, total: calendar.totalContributions } satisfies ContributionsResponse,
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (err) {
    console.error("GitHub contributions fetch failed:", err);
    return NextResponse.json({ error: "Fetch failed" }, { status: 500 });
  }
}
