import { describe, expect, it } from "vitest";
import {
  chatRequestSchema,
  contactFormSchema,
  profileSchema,
  projectSchema,
} from "./schemas";
import { SEED_PROFILE, SEED_PROJECTS } from "./seed";

describe("CMS Seed & Validation Schemas", () => {
  it("validates seed profile against profileSchema", () => {
    const result = profileSchema.safeParse(SEED_PROFILE);
    expect(result.success).toBe(true);
  });

  it("validates all 6 seed projects against projectSchema", () => {
    expect(SEED_PROJECTS).toHaveLength(6);
    for (const project of SEED_PROJECTS) {
      const result = projectSchema.safeParse(project);
      expect(result.success).toBe(true);
    }
  });

  it("accepts valid contact submissions and blocks honeypot/short messages", () => {
    const valid = contactFormSchema.safeParse({
      name: "Hiring Manager",
      email: "team@example.com",
      subject: "Senior Full-Stack Engineer",
      message: "We reviewed your Textile ERP and Flutter work and would love to chat.",
      website: "",
      turnstileToken: "",
    });
    expect(valid.success).toBe(true);

    const bot = contactFormSchema.safeParse({
      name: "Bot",
      email: "bot@example.com",
      subject: "Spam",
      message: "This is a spam message with honeypot filled.",
      website: "https://spam.invalid",
      turnstileToken: "",
    });
    expect(bot.success).toBe(false);

    const invalidEmail = contactFormSchema.safeParse({
      name: "Jane",
      email: "not-an-email",
      subject: "Hello",
      message: "Valid length message here.",
      website: "",
      turnstileToken: "",
    });
    expect(invalidEmail.success).toBe(false);
  });

  it("validates chat payloads, allows long prior assistant replies, and checks 500-char limit only on newest user turn", () => {
    const valid = chatRequestSchema.safeParse({
      messages: [
        { role: "user", content: "What ERP projects did Ashenafi build?" },
      ],
    });
    expect(valid.success).toBe(true);

    // Regression case: long prior assistant reply (>500 chars) followed by short question
    const longHistoryShortFollowUp = chatRequestSchema.safeParse({
      messages: [
        { role: "user", content: "Why should I hire him?" },
        {
          role: "assistant",
          content:
            "Ashenafi built multiple enterprise ERP and AI applications. ".repeat(14),
        },
        { role: "user", content: "where does he learn?" },
      ],
    });
    expect(longHistoryShortFollowUp.success).toBe(true);

    // 10+ turns (e.g. 12 messages) accepted cleanly
    const twelveMessages = Array.from({ length: 11 }, (_, idx) => ({
      role: (idx % 2 === 0 ? "user" : "assistant") as "user" | "assistant",
      content: idx % 2 === 1 ? "Long assistant summary ".repeat(30) : `Turn ${idx}`,
    }));
    twelveMessages.push({ role: "user", content: "where does he learn?" });
    expect(chatRequestSchema.safeParse({ messages: twelveMessages }).success).toBe(true);

    const exact500 = chatRequestSchema.safeParse({
      messages: [{ role: "user", content: "a".repeat(500) }],
    });
    expect(exact500.success).toBe(true);

    const over500 = chatRequestSchema.safeParse({
      messages: [{ role: "user", content: "a".repeat(501) }],
    });
    expect(over500.success).toBe(false);
    if (!over500.success) {
      expect(over500.error.issues[0]?.message).toBe(
        "Questions are limited to 500 characters."
      );
    }

    const trailingAssistant = chatRequestSchema.safeParse({
      messages: [{ role: "assistant", content: "Hello" }],
    });
    expect(trailingAssistant.success).toBe(false);

    const empty = chatRequestSchema.safeParse({ messages: [] });
    expect(empty.success).toBe(false);
  });
});
