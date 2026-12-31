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

  it("validates chat payloads, enforces 500-char max only on long input, and rejects non-user trailing turns", () => {
    const valid = chatRequestSchema.safeParse({
      messages: [
        { role: "user", content: "What ERP projects did Ashenafi build?" },
      ],
    });
    expect(valid.success).toBe(true);

    const exact500 = chatRequestSchema.safeParse({
      messages: [{ role: "user", content: "a".repeat(500) }],
    });
    expect(exact500.success).toBe(true);

    const over500 = chatRequestSchema.safeParse({
      messages: [{ role: "user", content: "a".repeat(501) }],
    });
    expect(over500.success).toBe(false);

    const trailingAssistant = chatRequestSchema.safeParse({
      messages: [{ role: "assistant", content: "Hello" }],
    });
    expect(trailingAssistant.success).toBe(false);

    const empty = chatRequestSchema.safeParse({ messages: [] });
    expect(empty.success).toBe(false);
  });
});
