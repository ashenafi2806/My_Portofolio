import { headers } from "next/headers";
import { NextResponse } from "next/server";
import {
  buildFallbackReply,
  buildSystemInstruction,
  finalizeAssistantReply,
  isOffTopicOrRefusal,
  type PortfolioKnowledge,
} from "@/lib/chat/context";
import {
  getCertificates,
  getEducation,
  getExperiences,
  getProfile,
  getProjects,
  getSkills,
} from "@/lib/cms/data";
import {
  chatRequestSchema,
  MAX_CHAT_HISTORY_MESSAGES,
  type ChatMessage,
} from "@/lib/cms/schemas";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 20;

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(key);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

async function callGemini(
  messages: ChatMessage[],
  knowledge: PortfolioKnowledge
): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const model =
    process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: buildSystemInstruction(knowledge) }],
        },
        contents,
        // Note: gemini-3.5-flash-lite rejects custom temperature/topP/topK params.
        generationConfig: {
          maxOutputTokens: 320,
        },
      }),
      signal: AbortSignal.timeout(9000),
    });

    if (!res.ok) {
      return null;
    }

    const payload = (await res.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{ text?: string }>;
        };
      }>;
    };

    const text = payload.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("")
      .trim();

    return text && text.length > 0 ? text : null;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ||
          "Please provide a valid question.",
      },
      { status: 400 }
    );
  }

  const hdrs = await headers();
  const forwarded = hdrs.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0]?.trim() || "unknown" : "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      {
        error:
          "Too many questions sent in a short time. Please wait a few minutes or use /contact.",
      },
      { status: 429 }
    );
  }

  const [profile, projects, skills, experiences, education, certificates] =
    await Promise.all([
      getProfile(),
      getProjects(),
      getSkills(),
      getExperiences(),
      getEducation(),
      getCertificates(),
    ]);

  const knowledge: PortfolioKnowledge = {
    profile,
    projects,
    skills,
    experiences,
    education,
    certificates,
  };

  const recentMessages = parsed.data.messages.slice(-MAX_CHAT_HISTORY_MESSAGES);
  const latestQuestion =
    recentMessages[recentMessages.length - 1]?.content ?? "";

  // Short-circuit clear off-topic prompts so they always return one brief refusal with zero links
  if (
    isOffTopicOrRefusal(
      latestQuestion,
      "",
      recentMessages.length > 1
    )
  ) {
    const refusal = buildFallbackReply(recentMessages, knowledge);
    return NextResponse.json({
      reply: refusal.reply,
      actions: [],
      source: "fallback",
    });
  }

  const geminiReply = await callGemini(recentMessages, knowledge);

  if (geminiReply) {
    const finalized = finalizeAssistantReply(
      latestQuestion,
      geminiReply,
      knowledge
    );
    return NextResponse.json({
      reply: finalized.reply,
      actions: finalized.actions,
      source: "gemini",
    });
  }

  const fallback = buildFallbackReply(recentMessages, knowledge);
  return NextResponse.json({
    reply: fallback.reply,
    actions: fallback.actions,
    source: "fallback",
  });
}
