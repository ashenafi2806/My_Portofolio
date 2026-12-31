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
  it("builds system instructions with 80-word cap, no-hype rule, and verified facts", () => {
    const prompt = buildSystemInstruction(KNOWLEDGE);
    expect(prompt).toContain("under 80 words");
    expect(prompt).toContain("Textile Factory ERP Ecosystem");
    expect(prompt).toContain("RedFox ICT Solutions PLC");
    expect(prompt).toContain(SEED_PROFILE.email);
  });

  it("shows zero links for greetings, off-topic questions, and refusals", () => {
    const greet = buildFallbackReply("Hello", KNOWLEDGE);
    expect(greet.actions).toHaveLength(0);

    const offTopic = buildFallbackReply(
      "What is the weather forecast today?",
      KNOWLEDGE
    );
    expect(offTopic.actions).toHaveLength(0);

    const phone = buildFallbackReply(
      "What is Ashenafi's phone number?",
      KNOWLEDGE
    );
    expect(phone.reply.toLowerCase()).toContain("private");
    expect(phone.actions).toHaveLength(0);

    const inferredOnRefusal = inferActionsForContext(
      "Hi there",
      "Hello! Ask about Ashenafi.",
      KNOWLEDGE
    );
    expect(inferredOnRefusal).toHaveLength(0);
  });

  it("caps links at 2 and avoids guessing unknown years for a skill", () => {
    const res = buildFallbackReply(
      "How many years of experience does he have with NestJS?",
      KNOWLEDGE
    );
    expect(wordCount(res.reply)).toBeLessThanOrEqual(80);
    expect(res.reply.toLowerCase()).toContain("aren't listed");
    expect(res.reply).toContain("Textile Factory ERP");
    expect(res.reply).toContain(SEED_PROFILE.email);
    expect(res.actions.length).toBeLessThanOrEqual(2);
  });

  it("answers 'Why hire him?' with 3 fact-tied points under 80 words", () => {
    const res = buildFallbackReply("Why hire him?", KNOWLEDGE);
    const lines = res.reply.split("\n").filter((l) => l.trim().startsWith("-"));
    expect(lines).toHaveLength(3);
    expect(wordCount(res.reply)).toBeLessThanOrEqual(80);
    expect(res.reply.toLowerCase()).not.toContain("proven");
    expect(res.reply.toLowerCase()).not.toContain("production-grade");
    expect(res.actions.length).toBeLessThanOrEqual(2);
  });

  it("provides email and LinkedIn when asked for contact or unable to answer", () => {
    const contact = buildFallbackReply("How can I contact him?", KNOWLEDGE);
    expect(contact.reply).toContain(SEED_PROFILE.email);
    expect(contact.reply).toContain(SEED_PROFILE.linkedinUrl);

    const unableToAnswer = buildFallbackReply(
      "What is his expected salary or notice period?",
      KNOWLEDGE
    );
    expect(unableToAnswer.reply).toContain(SEED_PROFILE.email);
    expect(unableToAnswer.reply).toContain(SEED_PROFILE.linkedinUrl);

    const offTopic = buildFallbackReply(
      "What is his favorite football team?",
      KNOWLEDGE
    );
    expect(offTopic.actions).toHaveLength(0);
  });

  it("uses conversation history to resolve follow-ups like 'the second one'", () => {
    const res = buildFallbackReply(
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
    expect(res.reply).toContain("AlFerid");
    expect(res.actions[0]?.href).toBe("/projects/alferid-hifz-management");
  });
});
