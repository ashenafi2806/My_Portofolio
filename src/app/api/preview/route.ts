import { timingSafeEqual } from "node:crypto";
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export async function GET(request: NextRequest) {
  const disable = request.nextUrl.searchParams.get("disable");
  if (disable === "true") {
    const draft = await draftMode();
    draft.disable();
    redirect("/");
  }

  const secret = process.env.PREVIEW_SECRET;
  const provided = request.nextUrl.searchParams.get("secret") || "";
  if (!secret || !provided || !safeEqual(provided, secret)) {
    return Response.json({ error: "Invalid preview secret." }, { status: 401 });
  }

  const slug = request.nextUrl.searchParams.get("slug");
  const draft = await draftMode();
  draft.enable();

  const target =
    slug && /^[a-z0-9-]+$/.test(slug) ? `/projects/${slug}` : "/projects";
  redirect(target);
}
