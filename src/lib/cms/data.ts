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
      return fallback;
    }
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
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
  const cleanSlug = decodeURIComponent(slug).trim();
  cacheTag("projects", `project:${cleanSlug}`);
  cacheLife("max");

  const seedMatch = SEED_PROJECTS.find((p) => p.slug === cleanSlug) ?? null;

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
    const raw = await client.fetch(PROJECT_BY_SLUG_QUERY, { slug: cleanSlug });
    if (raw) {
      const parsed = projectSchema.safeParse(raw);
      if (parsed.success) return parsed.data;
    }
    // Fallback if a CMS slug contains stray whitespace (handled cleanly by projectSchema trim)
    const allProjects = await getProjects();
    return allProjects.find((p) => p.slug === cleanSlug) ?? seedMatch;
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
