import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

const TYPE_TO_TAGS: Record<string, string[]> = {
  profile: ["profile"],
  project: ["projects"],
  skill: ["skills"],
  experience: ["experience"],
  education: ["education"],
  certificate: ["certificates"],
};

export async function GET(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json(
      { error: "Revalidation secret is not configured." },
      { status: 500 },
    );
  }

  const provided = request.nextUrl.searchParams.get("secret") || "";
  if (!provided || !safeEqual(provided, secret)) {
    return Response.json({ error: "Invalid secret." }, { status: 401 });
  }

  const tags = [
    "profile",
    "projects",
    "skills",
    "experience",
    "education",
    "certificates",
  ];
  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }

  return Response.json({ revalidated: true, tags, now: Date.now() });
}

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json(
      { error: "Revalidation secret is not configured." },
      { status: 500 },
    );
  }

  const provided =
    request.headers.get("x-sanity-secret") ||
    request.nextUrl.searchParams.get("secret") ||
    "";

  if (!provided || !safeEqual(provided, secret)) {
    return Response.json({ error: "Invalid secret." }, { status: 401 });
  }

  let body: { _type?: string; slug?: { current?: string } | string } = {};
  try {
    body = (await request.json()) as typeof body;
  } catch {
    body = {};
  }

  const tags = new Set<string>(
    TYPE_TO_TAGS[body._type || ""] || [
      "profile",
      "projects",
      "skills",
      "experience",
      "education",
      "certificates",
    ],
  );

  const slug = typeof body.slug === "string" ? body.slug : body.slug?.current;
  if (slug) {
    tags.add(`project:${slug}`);
  }

  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }

  return Response.json({
    revalidated: true,
    tags: Array.from(tags),
    now: Date.now(),
  });
}
