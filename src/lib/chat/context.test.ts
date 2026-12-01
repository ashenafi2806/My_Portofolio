import { describe, expect, it } from "vitest";
import {
  SEED_CERTIFICATES,
  SEED_EDUCATION,
  SEED_EXPERIENCES,
  SEED_PROFILE,
  SEED_PROJECTS,
  SEED_SKILLS,
} from "../cms/seed";
import {
  buildFallbackReply,
  buildSystemInstruction,
  inferActionsForContext,
  type PortfolioKnowledge,
} from "./context";

const KNOWLEDGE: PortfolioKnowledge = {
  profile: SEED_PROFILE,
  projects: SEED_PROJECTS,
  skills: SEED_SKILLS,
  experiences: SEED_EXPERIENCES,
  education: SEED_EDUCATION,
  certificates: SEED_CERTIFICATES,
};

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

describe("Portfolio Chat Context & Fallback", () => {
  it("enforces under-80-word, no-hype, paragraph-closing, and no-Google-backing rules", () => {
    const prompt = buildSystemInstruction(KNOWLEDGE);
    expect(prompt).toContain("under 80 words");
    expect(prompt).toContain("own separate paragraph");
    expect(prompt).toContain("Do not mention Google's backing of A2SV");
    expect(prompt.toLowerCase()).not.toContain("google-backed");
    expect(prompt.toLowerCase()).not.toContain("backed by google");
  });

  it("shows contact details only for contact/hiring interest or missing data", () => {
    const projectRes = buildFallbackReply(
      "Tell me about the Textile ERP project",
      KNOWLEDGE
    );
    expect(projectRes.reply).not.toContain(SEED_PROFILE.email);
    expect(
      projectRes.actions.some((a) => a.kind === "copy_email")
    ).toBe(false);

    const stackRes = buildFallbackReply(
      "What tech stack does he use?",
      KNOWLEDGE
    );
    expect(stackRes.reply).not.toContain(SEED_PROFILE.email);
    expect(stackRes.actions.some((a) => a.kind === "copy_email")).toBe(false);

    const contactRes = buildFallbackReply("How can I contact him?", KNOWLEDGE);
    expect(contactRes.reply).toContain(SEED_PROFILE.email);
    expect(contactRes.reply).toContain(SEED_PROFILE.linkedinUrl);

    const missingRes = buildFallbackReply(
      "What is his expected salary or notice period?",
      KNOWLEDGE
    );
    expect(missingRes.reply).toContain(SEED_PROFILE.email);
    expect(missingRes.reply).toContain(SEED_PROFILE.linkedinUrl);
  });

  it("handles employers not in history in one sentence and omits Google backing of A2SV", () => {
    const res = buildFallbackReply("Did he work at Google?", KNOWLEDGE);
    const sentences = res.reply.split(/(?<=[.!?])\s+/).filter(Boolean);
    expect(sentences).toHaveLength(1);
    expect(res.reply).toContain("has not worked at Google");
    expect(res.reply).toContain("RedFox ICT Solutions PLC");
    expect(res.reply).toContain("A2SV");
    expect(res.reply.toLowerCase()).not.toContain("google-backed");
  });

  it("answers 'Why hire him?' cleanly without Google-A2SV mention or closing inside bullets", () => {
    const res = buildFallbackReply("Why hire him?", KNOWLEDGE);
    const lines = res.reply.split("\n").filter((l) => l.trim().startsWith("-"));
    expect(lines).toHaveLength(3);
    expect(wordCount(res.reply)).toBeLessThanOrEqual(80);
    expect(res.reply.toLowerCase()).not.toContain("google");
    expect(res.reply.toLowerCase()).not.toContain("proven");
    expect(res.reply.toLowerCase()).not.toContain("production-grade");
    expect(res.actions.length).toBeLessThanOrEqual(2);
  });

  it("returns one 'Browse All Projects' link when listing all projects", () => {
    const res = buildFallbackReply("List all his projects", KNOWLEDGE);
    expect(res.actions).toEqual([
      { label: "Browse All Projects", href: "/projects", kind: "route" },
    ]);

    const inferred = inferActionsForContext(
      "Show me all projects",
      "He built Textile ERP, AlFerid, Social Spark, and Organization Application Platform.",
      KNOWLEDGE
    );
    expect(inferred).toEqual([
      { label: "Browse All Projects", href: "/projects", kind: "route" },
    ]);
  });

  it("shows zero links for greetings, off-topic questions, and phone refusals", () => {
    expect(buildFallbackReply("Hello", KNOWLEDGE).actions).toHaveLength(0);
    expect(
      buildFallbackReply("What is the weather forecast?", KNOWLEDGE).actions
    ).toHaveLength(0);
    expect(
      buildFallbackReply("What is his phone number?", KNOWLEDGE).actions
    ).toHaveLength(0);
  });

  it("avoids guessing unknown years for a skill and resolves history follow-ups", () => {
    const skillRes = buildFallbackReply(
      "How many years of experience does he have with NestJS?",
      KNOWLEDGE
    );
    expect(wordCount(skillRes.reply)).toBeLessThanOrEqual(80);
    expect(skillRes.reply.toLowerCase()).toContain("aren't listed");
    expect(skillRes.reply).toContain(SEED_PROFILE.email);
    expect(skillRes.actions.length).toBeLessThanOrEqual(2);

    const followUp = buildFallbackReply(
      [
        { role: "user", content: "Which ERP systems did he build?" },
        {
          role: "assistant",
          content:
            "He built Textile Factory ERP Ecosystem and AlFerid — Hifz Management System.",
        },
        { role: "user", content: "Tell me more about the second one" },
      ],
      KNOWLEDGE
    );
    expect(followUp.reply).toContain("AlFerid");
    expect(followUp.actions[0]?.href).toBe("/projects/alferid-hifz-management");
  });
});
