import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { z } from "zod";
import { isSanityConfigured } from "@/sanity/env";
import { sanityClient, sanityPreviewClient } from "@/sanity/lib/client";
import {
  CERTIFICATES_QUERY,
  EDUCATION_QUERY,
  EXPERIENCES_QUERY,
  PROFILE_QUERY,
  PROJECTS_QUERY,
  PROJECT_BY_SLUG_QUERY,
  SKILLS_QUERY,
} from "@/sanity/queries";
import {
  certificateSchema,
  educationSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  skillGroupSchema,
  type Certificate,
  type Education,
  type Experience,
  type Profile,
  type Project,
  type SkillGroup,
} from "./schemas";
import {
  SEED_CERTIFICATES,
  SEED_EDUCATION,
  SEED_EXPERIENCES,
  SEED_PROFILE,
  SEED_PROJECTS,
  SEED_SKILLS,
} from "./seed";

async function fetchSanity<T>(
  query: string,
  schema: z.ZodType<T>,
  fallback: T,
  params: Record<string, string> = {}
): Promise<T> {
  if (!isSanityConfigured || !sanityClient) {
    return fallback;
  }

  let isDraft = false;
  try {
    isDraft = (await draftMode()).isEnabled;
  } catch {
    isDraft = false;
  }

  const client = isDraft && sanityPreviewClient ? sanityPreviewClient : sanityClient;

  try {
    const raw = await client.fetch(query, params);
    if (!raw || (Array.isArray(raw) && raw.length === 0)) {
      console.warn("[Sanity] Empty result for query, using fallback. Query:", query.slice(0, 80));
      return fallback;
    }
    console.log("[Sanity] Raw result keys:", Array.isArray(raw) ? `array(${raw.length})` : Object.keys(raw as object).join(", "));
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      console.error("[Sanity] Schema parse failed:", JSON.stringify(parsed.error.issues.slice(0, 5)));
      return fallback;
    }
    return parsed.data;
  } catch {
    return fallback;
  }
}

export async function getProfile(): Promise<Profile> {
  "use cache";
  cacheTag("profile");
  cacheLife("max");
  return fetchSanity(PROFILE_QUERY, profileSchema, SEED_PROFILE);
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag("projects");
  cacheLife("max");
  return fetchSanity(PROJECTS_QUERY, z.array(projectSchema), SEED_PROJECTS);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  cacheTag("projects", `project:${slug}`);
  cacheLife("max");

  const seedMatch = SEED_PROJECTS.find((p) => p.slug === slug) ?? null;

  if (!isSanityConfigured || !sanityClient) {
    return seedMatch;
  }

  let isDraft = false;
  try {
    isDraft = (await draftMode()).isEnabled;
  } catch {
    isDraft = false;
  }

  const client = isDraft && sanityPreviewClient ? sanityPreviewClient : sanityClient;

  try {
    const raw = await client.fetch(PROJECT_BY_SLUG_QUERY, { slug });
    if (!raw) return seedMatch;
    const parsed = projectSchema.safeParse(raw);
    return parsed.success ? parsed.data : seedMatch;
  } catch {
    return seedMatch;
  }
}

export async function getSkills(): Promise<SkillGroup[]> {
  "use cache";
  cacheTag("skills");
  cacheLife("max");
  return fetchSanity(SKILLS_QUERY, z.array(skillGroupSchema), SEED_SKILLS);
}

export async function getExperiences(): Promise<Experience[]> {
  "use cache";
  cacheTag("experience");
  cacheLife("max");
  return fetchSanity(
    EXPERIENCES_QUERY,
    z.array(experienceSchema),
    SEED_EXPERIENCES
  );
}

export async function getEducation(): Promise<Education[]> {
  "use cache";
  cacheTag("education");
  cacheLife("max");
  return fetchSanity(EDUCATION_QUERY, z.array(educationSchema), SEED_EDUCATION);
}

export async function getCertificates(): Promise<Certificate[]> {
  "use cache";
  cacheTag("certificates");
  cacheLife("max");
  return fetchSanity(
    CERTIFICATES_QUERY,
    z.array(certificateSchema),
    SEED_CERTIFICATES
  );
}
