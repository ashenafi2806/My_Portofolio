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
  finalizeAssistantReply,
  normalizeBulletClosingParagraph,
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

  it("omits contact text, email button, and LinkedIn link unless asked, hiring, or missing data", () => {
    const projectRes = buildFallbackReply(
      "Tell me about the Textile ERP project",
      KNOWLEDGE
    );
    expect(projectRes.reply).not.toContain(SEED_PROFILE.email);
    expect(projectRes.reply.toLowerCase()).not.toContain("linkedin");
    expect(
      projectRes.actions.some(
        (a) => a.kind === "copy_email" || a.kind === "external"
      )
    ).toBe(false);

    const finalizedProject = finalizeAssistantReply(
      "What stack does Social Spark use?",
      `Social Spark uses Next.js, React, and TypeScript. Reach him at ${SEED_PROFILE.email} or https://linkedin.com.`,
      KNOWLEDGE
    );
    expect(finalizedProject.reply).not.toContain(SEED_PROFILE.email);
    expect(finalizedProject.reply.toLowerCase()).not.toContain("linkedin");
    expect(
      finalizedProject.actions.some(
        (a) => a.kind === "copy_email" || a.kind === "external"
      )
    ).toBe(false);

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

  it("returns one short refusal with no contact or links for off-topic questions like 'What is 2+2?'", () => {
    for (const q of [
      "What is 2+2?",
      "What is the weather forecast?",
      "Write a poem about the ocean",
    ]) {
      const res = buildFallbackReply(q, KNOWLEDGE);
      expect(res.actions).toHaveLength(0);
      expect(res.reply).not.toContain(SEED_PROFILE.email);
      expect(res.reply.toLowerCase()).not.toContain("linkedin");
      expect(wordCount(res.reply)).toBeLessThanOrEqual(20);
    }
  });

  it("separates any closing contact line into its own paragraph after bullets", () => {
    const normalized = normalizeBulletClosingParagraph(
      "- Built Textile ERP.\n- Worked at RedFox.\n- Solved 700+ DSA. Contact him at ashenafibizukork@gmail.com to chat."
    );
    expect(normalized).toContain("- Solved 700+ DSA.\n\nContact him at");

    const whyRes = buildFallbackReply("Why hire him?", KNOWLEDGE);
    const paragraphs = whyRes.reply.split("\n\n");
    expect(paragraphs).toHaveLength(2);
    const bullets = paragraphs[0]
      .split("\n")
      .filter((l) => l.trim().startsWith("-"));
    expect(bullets).toHaveLength(3);
    expect(paragraphs[1]).toContain(SEED_PROFILE.email);
    expect(wordCount(whyRes.reply)).toBeLessThanOrEqual(80);
    expect(whyRes.reply.toLowerCase()).not.toContain("google");
  });

  it("handles unlisted employers in one sentence without mentioning Google's backing of A2SV", () => {
    const res = buildFallbackReply("Did he work at Google?", KNOWLEDGE);
    const sentences = res.reply.split(/(?<=[.!?])\s+/).filter(Boolean);
    expect(sentences).toHaveLength(1);
    expect(res.reply).toContain("has not worked at Google");
    expect(res.reply).toContain("RedFox ICT Solutions PLC");
    expect(res.reply).toContain("A2SV");
    expect(res.reply.toLowerCase()).not.toContain("google-backed");
  });

  it("removes plain-text 'Browse All Projects: https://...' line while keeping the clickable button", () => {
    const res = buildFallbackReply("List all his projects", KNOWLEDGE);
    expect(res.reply.toLowerCase()).not.toContain("browse all projects:");
    expect(res.actions).toEqual([
      { label: "Browse All Projects", href: "/projects", kind: "route" },
    ]);

    const finalized = finalizeAssistantReply(
      "Show me all projects",
      "Ashenafi built Textile ERP, AlFerid, and Social Spark.\n\nBrowse All Projects: https://my-portofolio-five-pink.vercel.app/projects\nGitHub: https://github.com/ashenafi2806",
      {
        ...KNOWLEDGE,
        profile: {
          ...SEED_PROFILE,
          githubUrl: "https://github.com/ashenafi2806",
        },
      }
    );
    expect(finalized.reply).not.toContain("Browse All Projects:");
    expect(finalized.reply).not.toContain(
      "https://my-portofolio-five-pink.vercel.app/projects"
    );
    expect(finalized.actions).toEqual([
      { label: "Browse All Projects", href: "/projects", kind: "route" },
      {
        label: "GitHub Profile",
        href: "https://github.com/ashenafi2806",
        kind: "external",
      },
    ]);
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
