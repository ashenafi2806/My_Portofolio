import { z } from "zod";

export const projectCategorySchema = z.enum([
  "erp",
  "backend",
  "mobile",
  "frontend",
]);

export type ProjectCategory = z.infer<typeof projectCategorySchema>;

export const galleryItemSchema = z.object({
  url: z.string().min(1),
  caption: z.string().nullable().optional(),
});

export const projectSchema = z.object({
  slug: z
    .string()
    .transform((value) => value.trim())
    .pipe(z.string().min(1)),
  title: z.string().min(1),
  badge: z.string().nullable().optional(),
  category: projectCategorySchema,
  featured: z.boolean().default(false),
  order: z.number().default(10),
  isPrivateRepo: z.boolean().default(false),
  role: z.string().nullable().optional(),
  platforms: z.string().nullable().optional(),
  summary: z.string().min(1),
  problem: z.string().nullable().optional(),
  solution: z.string().nullable().optional(),
  impactHighlight: z.string().nullable().optional(),
  architectureSteps: z.array(z.string()).nullable().optional(),
  architectureNote: z.string().nullable().optional(),
  decisions: z.array(z.string()).nullable().optional(),
  modules: z.array(z.string()).nullable().optional(),
  stack: z.array(z.string()).nullable().optional(),
  coverImageUrl: z.string().nullable().optional(),
  gallery: z.array(galleryItemSchema).nullable().optional(),
  repoUrl: z.string().nullable().optional(),
  liveUrl: z.string().nullable().optional(),
});

export type Project = z.infer<typeof projectSchema>;

export const profileSchema = z.object({
  fullName: z.string().min(1),
  roleEyebrow: z.string().nullable().optional(),
  headline: z.string().min(1),
  subheadline: z.string().nullable().optional(),
  availabilityLabel: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  email: z.string().email(),
  githubUrl: z.string().nullable().optional(),
  linkedinUrl: z.string().nullable().optional(),
  leetcodeUrl: z.string().nullable().optional(),
  codeforcesUrl: z.string().nullable().optional(),
  aboutTitle: z.string().nullable().optional(),
  aboutBio: z.string().nullable().optional(),
  avatarUrl: z.string().nullable().optional(),
  cvUrl: z.string().nullable().optional(),
});

export type Profile = z.infer<typeof profileSchema>;

export const skillGroupSchema = z.object({
  group: z.string().min(1),
  items: z.array(z.string()).default([]),
  order: z.number().default(1),
});

export type SkillGroup = z.infer<typeof skillGroupSchema>;

export const experienceSchema = z.object({
  company: z.string().min(1),
  role: z.string().min(1),
  location: z.string().nullable().optional(),
  period: z.string().min(1),
  highlights: z.array(z.string()).default([]),
  order: z.number().default(1),
});

export type Experience = z.infer<typeof experienceSchema>;

export const educationSchema = z.object({
  institution: z.string().min(1),
  program: z.string().min(1),
  period: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  order: z.number().default(1),
});

export type Education = z.infer<typeof educationSchema>;

export const certificateSchema = z.object({
  title: z.string().min(1),
  issuer: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  link: z.string().nullable().optional(),
  order: z.number().default(1),
});

export type Certificate = z.infer<typeof certificateSchema>;

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please enter a brief subject.").max(140),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about the role or project.")
    .max(3000),
  website: z.string().max(0, "Invalid submission."),
  turnstileToken: z.string(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const MAX_CHAT_MESSAGE_LENGTH = 500;
export const MAX_CHAT_HISTORY_MESSAGES = 10;

export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z
    .string()
    .trim()
    .min(1, "Please enter a question.")
    .max(4000, "History message exceeds maximum allowed size."),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;

export const chatRequestSchema = z.object({
  messages: z
    .array(chatMessageSchema)
    .min(1, "At least one message is required.")
    .max(30, "Conversation history limit reached.")
    .superRefine((msgs, ctx) => {
      const latest = msgs[msgs.length - 1];
      if (!latest || latest.role !== "user") {
        ctx.addIssue({
          code: "custom",
          message: "The latest message must come from the visitor.",
        });
        return;
      }
      if (latest.content.length > MAX_CHAT_MESSAGE_LENGTH) {
        ctx.addIssue({
          code: "custom",
          path: [msgs.length - 1, "content"],
          message: "Questions are limited to 500 characters.",
        });
      }
    }),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

export interface ChatAction {
  label: string;
  href: string;
  kind: "route" | "download" | "external" | "copy_email";
}

export interface ChatResponse {
  reply: string;
  actions: ChatAction[];
  source: "gemini" | "fallback";
}
