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

describe("Portfolio Chat Context & Fallback", () => {
  it("builds system instructions grounded in profile, projects, and privacy rule", () => {
    const prompt = buildSystemInstruction(KNOWLEDGE);
    expect(prompt).toContain("Textile Factory ERP Ecosystem");
    expect(prompt).toContain("700+ algorithmic problems solved");
    expect(prompt).toContain("NEVER provide or guess any phone number");
  });

  it("refuses phone disclosure in fallback mode and offers email/contact actions", () => {
    const res = buildFallbackReply(
      "What is Ashenafi's phone number or WhatsApp?",
      KNOWLEDGE
    );
    expect(res.reply.toLowerCase()).toContain("private");
    expect(res.actions.some((a) => a.href === "/contact")).toBe(true);
    expect(res.actions.some((a) => a.kind === "copy_email")).toBe(true);
  });

  it("answers project and stack questions from verified CMS seed data", () => {
    const erpRes = buildFallbackReply(
      "Tell me about the Textile ERP and Flutter app",
      KNOWLEDGE
    );
    expect(erpRes.reply).toContain("Textile Factory ERP Ecosystem");
    expect(
      erpRes.actions.some((a) => a.href === "/projects/textile-erp-ecosystem")
    ).toBe(true);

    const stackRes = buildFallbackReply("What tech stack does he use?", KNOWLEDGE);
    expect(stackRes.reply).toContain("TypeScript");
    expect(stackRes.reply).toContain("NestJS");
  });
});
